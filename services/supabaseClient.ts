
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://aqzedcrlfveyzvzpbsy.supabase.co';
const supabaseKey = 'sb_publishable_kz5zGeQDJlR_RsmE1wZkgg_0Te1yXL8';

export const supabase = createClient(supabaseUrl, supabaseKey);
