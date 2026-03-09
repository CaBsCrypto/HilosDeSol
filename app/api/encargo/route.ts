import { NextResponse } from 'next/server';
import { encargoSchema } from '@/lib/types';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Validate with Zod
        const result = encargoSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                { error: 'Datos inválidos', details: result.error.format() },
                { status: 400 }
            );
        }

        // Mock logging or email sending
        console.log('Nuevo encargo recibido:', result.data);

        // In a real app, you would send an email or save to DB here

        return NextResponse.json({ success: true, message: 'Encargo recibido correctamente' });
    } catch (error) {
        return NextResponse.json(
            { error: 'Error interno del servidor' },
            { status: 500 }
        );
    }
}
