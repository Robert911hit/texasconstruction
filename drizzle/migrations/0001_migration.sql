create policy "Anyone can view media" on storage.objects for select to anon using (bucket_id = 'media');
create policy "Auth can view media" on storage.objects for select to authenticated using (bucket_id = 'media');
create policy "Admins upload media" on storage.objects for insert to authenticated with check (bucket_id = 'media' and (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins update media" on storage.objects for update to authenticated using (bucket_id = 'media' and (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins delete media" on storage.objects for delete to authenticated using (bucket_id = 'media' and (select public.has_role((select auth.uid()), 'admin')));
alter table public.services add column image_path text;