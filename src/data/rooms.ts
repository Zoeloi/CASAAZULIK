import suiteOceano1 from '@/assets/suite-oceano-1.webp?w=800&format=webp';
import suiteOceano1SrcSet from '@/assets/suite-oceano-1.webp?w=480;800;1200;1600&format=webp&as=srcset';
import suiteOceano2 from '@/assets/suite-oceano-2.webp?w=800&format=webp';
import suiteOceano2SrcSet from '@/assets/suite-oceano-2.webp?w=480;800;1200;1600&format=webp&as=srcset';
import suiteOceano3 from '@/assets/suite-oceano-3.webp?w=800&format=webp';
import suiteOceano3SrcSet from '@/assets/suite-oceano-3.webp?w=480;800;1200;1600&format=webp&as=srcset';
import suiteOceano4 from '@/assets/suite-oceano-4.webp?w=800&format=webp';
import suiteOceano4SrcSet from '@/assets/suite-oceano-4.webp?w=480;800;1200;1600&format=webp&as=srcset';
import suiteOceano5 from '@/assets/suite-oceano-5.webp?w=800&format=webp';
import suiteOceano5SrcSet from '@/assets/suite-oceano-5.webp?w=480;800;1200;1600&format=webp&as=srcset';
import deluxeAzul1 from '@/assets/deluxe-azul-1.webp?w=800&format=webp';
import deluxeAzul1SrcSet from '@/assets/deluxe-azul-1.webp?w=480;800;1200;1600&format=webp&as=srcset';
import deluxeAzul2 from '@/assets/deluxe-azul-2.webp?w=800&format=webp';
import deluxeAzul2SrcSet from '@/assets/deluxe-azul-2.webp?w=480;800;1200;1600&format=webp&as=srcset';
import deluxeAzul3 from '@/assets/deluxe-azul-3.webp?w=800&format=webp';
import deluxeAzul3SrcSet from '@/assets/deluxe-azul-3.webp?w=480;800;1200;1600&format=webp&as=srcset';
import deluxeAzul4 from '@/assets/deluxe-azul-4.webp?w=800&format=webp';
import deluxeAzul4SrcSet from '@/assets/deluxe-azul-4.webp?w=480;800;1200;1600&format=webp&as=srcset';
import twinOla1 from '@/assets/twin-ola-1.webp?w=800&format=webp';
import twinOla1SrcSet from '@/assets/twin-ola-1.webp?w=480;800;1200;1600&format=webp&as=srcset';
import twinOla2 from '@/assets/twin-ola-2.webp?w=800&format=webp';
import twinOla2SrcSet from '@/assets/twin-ola-2.webp?w=480;800;1200;1600&format=webp&as=srcset';
import twinOla3 from '@/assets/twin-ola-3.webp?w=800&format=webp';
import twinOla3SrcSet from '@/assets/twin-ola-3.webp?w=480;800;1200;1600&format=webp&as=srcset';

export const WHATSAPP_NUMBER = '50576240484';

export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const getWhatsAppUrl = (message: string) =>
  `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;

export const PHONE_DISPLAY = '+505 7624-0484';

export interface RoomSummary {
  name: string;
  description: string;
  image: string;
  imageSrcSet?: string;
  guests: number | string;
  size: string;
  features: string[];
  price: string;
  slug: string;
}

export interface RoomDetail extends RoomSummary {
  longDescription: string;
  images: string[];
  imagesSrcSet?: string[];
  amenities: string[];
}

export const roomsSummary: RoomSummary[] = [
  {
    name: 'Ocean View',
    description: 'Habitación con vista al mar equipada con cama king size, sofá, A/C, ducha con agua caliente, baño privado y terraza. Precio para dos personas incluye desayuno Nicaragüense.',
    image: suiteOceano1,
    imageSrcSet: suiteOceano1SrcSet,
    guests: 2,
    size: '65 m²',
    features: ['Vista al mar', 'Cama King Size', 'A/C', 'Desayuno incluido'],
    price: '$150',
    slug: 'ocean-view',
  },
  {
    name: 'Deluxe Azul',
    description: 'Habitación con vista al jardín y vista paralela al mar desde la terraza, equipada con cama queen size, sofá, A/C, ducha con agua caliente, baño privado y terraza. Desde $135 para dos personas incluye desayuno Nicaragüense.',
    image: deluxeAzul1,
    imageSrcSet: deluxeAzul1SrcSet,
    guests: '2-4',
    size: '45 m²',
    features: ['Vista al jardín', 'Terraza', 'A/C', 'Desayuno incluido'],
    price: '$135 - $180',
    slug: 'deluxe-azul',
  },
  {
    name: 'Twin - Ola',
    description: 'Habitación grupal equipada con literas de madera y una cama king, baño privado, A/C, ducha con agua caliente. Capacidad máxima 4 personas.',
    image: twinOla1,
    imageSrcSet: twinOla1SrcSet,
    guests: 4,
    size: '35 m²',
    features: ['Literas de madera', 'Cama King', 'A/C', 'Baño privado'],
    price: '$180',
    slug: 'twin-ola',
  },
];

export const roomsDetail: Record<string, RoomDetail> = {
  'ocean-view': {
    name: 'Ocean View',
    description: 'Habitación con vista al mar equipada con cama king size, sofá, A/C, ducha con agua caliente, baño privado y terraza.',
    longDescription: 'Disfruta de nuestra habitación Ocean View, con vista al mar equipada con una cama king size, sofá, aire acondicionado, ducha con agua caliente, baño privado y terraza. El precio de $150 por noche es para dos personas e incluye un delicioso desayuno Nicaragüense. Despierta cada mañana con la brisa del Pacífico y el sonido de las olas mientras disfrutas de un espacio diseñado para tu máximo confort.',
    images: [suiteOceano1, suiteOceano2, suiteOceano3, suiteOceano4, suiteOceano5],
    imagesSrcSet: [suiteOceano1SrcSet, suiteOceano2SrcSet, suiteOceano3SrcSet, suiteOceano4SrcSet, suiteOceano5SrcSet],
    image: suiteOceano1,
    imageSrcSet: suiteOceano1SrcSet,
    guests: 2,
    size: '65 m²',
    features: ['Vista al mar', 'Cama King Size', 'Sofá', 'Aire acondicionado', 'Ducha con agua caliente', 'Baño privado', 'Terraza', 'Desayuno incluido'],
    price: '$150',
    slug: 'ocean-view',
    amenities: ['Cama King Size', 'Baño privado con ducha caliente', 'Sofá', 'Terraza', 'A/C', 'Desayuno Nicaragüense incluido'],
  },
  'deluxe-azul': {
    name: 'Deluxe Azul',
    description: 'Habitación con vista al jardín y vista paralela al mar desde la terraza, equipada con cama queen size, sofá, A/C, ducha con agua caliente, baño privado y terraza.',
    longDescription: 'Habitación con vista al jardín y vista paralela al mar desde la terraza equipada con una cama queen size, sofá, A/C, ducha con agua caliente, baño privado y terraza. Precio de $135 para dos personas incluye desayuno Nicaragüense.\n\nTambién disponible con vista al jardín equipada con dos camas queen size, A/C, ducha con agua caliente, baño privado. Precio de $180 para 4 personas, tarifa no incluye desayuno.',
    images: [deluxeAzul1, deluxeAzul2, deluxeAzul3, deluxeAzul4],
    imagesSrcSet: [deluxeAzul1SrcSet, deluxeAzul2SrcSet, deluxeAzul3SrcSet, deluxeAzul4SrcSet],
    image: deluxeAzul1,
    imageSrcSet: deluxeAzul1SrcSet,
    guests: '2-4',
    size: '45 m²',
    features: ['Vista al jardín', 'Vista al mar desde terraza', 'Cama Queen Size', 'Sofá', 'Aire acondicionado', 'Ducha con agua caliente', 'Baño privado', 'Terraza'],
    price: '$135 - $180',
    slug: 'deluxe-azul',
    amenities: ['Cama Queen Size (o 2 Queen Size)', 'Baño privado con ducha caliente', 'Sofá', 'Terraza', 'A/C', 'Desayuno incluido (tarifa 2 personas)'],
  },
  'twin-ola': {
    name: 'Twin - Ola',
    description: 'Habitación grupal equipada con literas de madera y una cama king, baño privado, A/C, ducha con agua caliente.',
    longDescription: 'Habitación grupal equipada con literas de madera y una cama king, baño privado, A/C, ducha con agua caliente. Precio de $180 por noche, tarifa no incluye desayuno. Capacidad máxima de 4 personas, ideal para grupos de amigos o familias que buscan compartir un espacio cómodo y bien equipado.',
    images: [twinOla1, twinOla2, twinOla3],
    imagesSrcSet: [twinOla1SrcSet, twinOla2SrcSet, twinOla3SrcSet],
    image: twinOla1,
    imageSrcSet: twinOla1SrcSet,
    guests: 4,
    size: '35 m²',
    features: ['Literas de madera', 'Cama King', 'Aire acondicionado', 'Ducha con agua caliente', 'Baño privado'],
    price: '$180',
    slug: 'twin-ola',
    amenities: ['Cama King', 'Literas de madera', 'Baño privado con ducha caliente', 'A/C'],
  },
};
