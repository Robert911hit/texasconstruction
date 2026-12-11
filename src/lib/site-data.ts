import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

export type Service = {
  id: string; slug: string; title: string; short_description: string; body: string;
  icon: string; image_path: string | null; image_url: string | null;
  seo_title: string | null; seo_description: string | null; featured: boolean; sort_order: number; published: boolean;
};

export const servicesQuery = queryOptions({
  queryKey: ["services"],
  queryFn: async (): Promise<Service[]> => {
    const { data, error } = await supabase.from("services").select("*").order("sort_order");
    if (error) throw error;
    return data as Service[];
  },
});

export const serviceQuery = (slug: string) =>
  queryOptions({
    queryKey: ["services", slug],
    queryFn: async (): Promise<Service | null> => {
      const { data, error } = await supabase.from("services").select("*").eq("slug", slug).maybeSingle();
      if (error) throw error;
      return data as Service | null;
    },
  });

export const testimonialsQuery = queryOptions({
  queryKey: ["testimonials"],
  queryFn: async () => {
    const { data, error } = await supabase.from("testimonials").select("*").order("sort_order");
    if (error) throw error;
    return data;
  },
});

/** Turn storage paths in the private media bucket into viewable links. */
export async function signPaths(paths: string[]): Promise<Record<string, string>> {
  const clean = paths.filter(Boolean);
  if (clean.length === 0) return {};
  const { data } = await supabase.storage.from("media").createSignedUrls(clean, 60 * 60 * 24 * 7);
  const out: Record<string, string> = {};
  for (const d of data ?? []) if (d.path && d.signedUrl) out[d.path] = d.signedUrl;
  return out;
}

export const galleryQuery = queryOptions({
  queryKey: ["gallery"],
  queryFn: async () => {
    const { data, error } = await supabase.from("gallery_images").select("*").order("sort_order").order("created_at", { ascending: false });
    if (error) throw error;
    const urls = await signPaths(data.map((d) => d.storage_path ?? "").filter(Boolean));
    return data.map((d) => ({ ...d, src: (d.storage_path ? urls[d.storage_path] : undefined) ?? d.image_url }));
  },
});

export const quoteSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  phone: z.string().trim().min(7, "Please enter a valid phone").max(30),
  email: z.string().trim().email("Please enter a valid email").max(255),
  address: z.string().trim().max(300).optional(),
  service: z.string().trim().max(100).optional(),
  message: z.string().trim().max(2000).optional(),
});
export type QuoteInput = z.infer<typeof quoteSchema>;

export async function submitQuote(input: QuoteInput) {
  const { error } = await supabase.from("quote_requests").insert({
    name: input.name, phone: input.phone, email: input.email,
    address: input.address || null, service: input.service || null, message: input.message || null,
  });
  if (error) throw error;
}
