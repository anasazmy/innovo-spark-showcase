import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface AssignRoleRequest {
  email: string;
  role: 'admin' | 'user';
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    );

    const { email, role }: AssignRoleRequest = await req.json();
    
    if (!email || !role) {
      throw new Error('Email and role are required');
    }

    console.log(`Attempting to assign ${role} role to ${email}`);

    // Get user by email from auth.users
    const { data: { users }, error: userError } = await supabaseAdmin.auth.admin.listUsers();
    
    if (userError) {
      console.error('Error fetching users:', userError);
      throw userError;
    }

    const user = users.find(u => u.email === email);
    
    if (!user) {
      throw new Error(`User with email ${email} not found. Please ensure they have signed up first.`);
    }

    console.log(`Found user: ${user.id}`);

    // Check if role already exists
    const { data: existingRole } = await supabaseAdmin
      .from('user_roles')
      .select('*')
      .eq('user_id', user.id)
      .eq('role', role)
      .maybeSingle();

    if (existingRole) {
      console.log('Role already exists');
      return new Response(
        JSON.stringify({ message: 'User already has this role' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
      );
    }

    // Insert the role
    const { error: insertError } = await supabaseAdmin
      .from('user_roles')
      .insert({ user_id: user.id, role });

    if (insertError) {
      console.error('Error inserting role:', insertError);
      throw insertError;
    }

    console.log(`Successfully assigned ${role} role to ${email}`);

    return new Response(
      JSON.stringify({ 
        message: `Successfully assigned ${role} role to ${email}`,
        user_id: user.id 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    );

  } catch (error) {
    console.error('Error in assign-admin-role function:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    );
  }
});
