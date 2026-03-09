import { z } from "zod";

export const encargoSchema = z.object({
    nombre: z.string().min(2, "El nombre es muy corto"),
    contacto: z.string().min(5, "Ingresa un WhatsApp o Email válido"),
    prenda: z.string().min(1, "Selecciona un tipo de prenda"),
    talla: z.enum(["XS", "S", "M", "L", "XL", "XXL"]),
    largo: z.string().optional(),
    color: z.string().min(1, "Selecciona un color"),
    notas: z.string().optional(),
});

export type EncargoFormData = z.infer<typeof encargoSchema>;

export interface GaleriaItem {
    id: string;
    nombre: string;
    precio: string;
    color: string;
    emoji: string;
}
