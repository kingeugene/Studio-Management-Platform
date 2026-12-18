import { createClient } from '@supabase/supabase-js';
import { expect, inject, test } from 'vitest';

test('local Supabase signs up a user', async () => {
  const supabase = createClient(inject('supabaseUrl'), inject('supabaseAnonKey'), {
    auth: { persistSession: false },
  });

  const { data, error } = await supabase.auth.signUp({
    email: `smoke-${crypto.randomUUID()}@example.test`,
    password: crypto.randomUUID(),
  });

  expect(error).toBeNull();
  expect(data.session).not.toBeNull();
});
