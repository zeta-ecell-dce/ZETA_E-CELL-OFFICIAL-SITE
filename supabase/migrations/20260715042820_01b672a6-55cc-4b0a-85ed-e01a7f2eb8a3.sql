create policy "public can read member photos"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'member-photos');

create policy "anyone can upload member photos"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'member-photos');