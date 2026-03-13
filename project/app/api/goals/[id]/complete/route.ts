import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { completed } = body;

    const { data: goal, error } = await supabase
      .from('goals')
      .update({ completed })
      .eq('id', params.id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(goal);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update goal status' },
      { status: 500 }
    );
  }
}
