import { z } from 'zod';
import { parseLocalDate, startOfLocalDay } from '../utils';

export const baseFormProductSchema = z
  .object({
    id: z
      .string()
      .min(3, 'El ID debe tener un minimo de 3 caracteres')
      .max(10, 'El ID debe tener un maximo de 10 caracteres'),
    name: z
      .string()
      .min(5, 'El nombre debe tener un minimo de 5 caracteres')
      .max(100, 'El nombre debe tener un maximo de 100 caracteres'),
    description: z
      .string()
      .min(10, 'La descripcion debe tener un minimo de 10 caracteres')
      .max(200, 'La descripcion debe tener un maximo de 200 caracteres'),
    logo: z.string().min(1, 'Logo es obligatorio'),
    date_release: z.string().date('Formato de fecha no valido'),
    date_revision: z.string().date('Formato de fecha no valido'),
  })
  .superRefine((data, context) => {
    const release = parseLocalDate(data.date_release);
    const today = startOfLocalDay(new Date());

    if (release < today) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['date_release'],
        message: 'la fecha de liberacion debe ser igual o mayor a la fecha actual',
      });
    }

    const revision = new Date(data.date_revision);
    const expected = new Date(data.date_release);

    expected.setFullYear(expected.getFullYear() + 1);

    if (revision.getTime() !== expected.getTime()) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['date_revision'],
        message:
          'La fecha de revision debe ser exactamente un año posterior a la fecha de liberación',
      });
    }
  });

export type FormProductType = z.infer<typeof baseFormProductSchema>;
