import miereSalcam35 from "../assets/miereSalcam35.avif";
import miereNuca1 from "../assets/miereNuca1.avif";
import miereNuca35 from "../assets/miereNuca35.avif";
import mierePoliflora from "../assets/mierePoliflora1.avif";
import mierePoliflora35 from "../assets/mierePoliflora35.avif";


// This file is used to centralize the product data and images for easy management and import in other components.

export type HoneyCategory = "toate" | "poliflora" | "salcam" | "nuca"; // category tyes (pentru filtrare)

export interface Product {
    id: number;
    honeyTitle: string;
    honeyCategory: Exclude<HoneyCategory, "toate">; // exclude filtrarea "toate" din honeyCategory pentru ca "toate" nu este o categorie reala de miere
    weight: number; // in kg sau grame
    image: string;
    whatsappText: string; // textul care va fi trimis in mesajul WhatsApp pentru comanda rapida
    description: string; // descrierea produsului
}

export const PRODUCTS: Product[] = [
    {
        id: 1,
        honeyTitle: "Miere Polifloră 1Kg",
        honeyCategory: "poliflora",
        weight: 1,
        image: mierePoliflora,
        whatsappText: "Salut! Doresc să comand un borcan de miere poliflora 1kg.",
        description: "Miere bogată și aromată, obținută din flori sălbatice."
    },
    {
        id: 2,
        honeyTitle: "Miere Polifloră 350g",
        honeyCategory: "poliflora",
        weight: 0.35,
        image: mierePoliflora35,
        whatsappText: "Salut! Doresc să comand un borcan de miere poliflora de 350g.",
        description: "Miere bogată și aromată, obținută din flori sălbatice."
    },
    {
        id: 3,
        honeyTitle: "Miere Salcâm 350g",
        honeyCategory: "salcam",
        weight: 0.35,
        image: miereSalcam35,
        whatsappText: "Salut! Doresc să comand un borcan de miere de salcam de 350g.",
        description: "Miere delicată, cu note florale fine."
    },
    {
        id: 4,
        honeyTitle: "Miere cu Nucă 1Kg",
        honeyCategory: "nuca",
        weight: 1,
        image: miereNuca1,
        whatsappText: "Salut! Doresc să comand un borcan de miere cu nuca de 1kg.",
        description: "Miere dulce și catifelată, cu un adaos gustos de nucă."
    },
    {
        id: 5,
        honeyTitle: "Miere cu Nucă 350g",
        honeyCategory: "nuca",
        weight: 0.35,
        image: miereNuca35,
        whatsappText: "Salut! Doresc să comand un borcan de miere cu nuca de 350g.",
        description: "Miere dulce și catifelată, cu un adaos gustos de nucă."
    }
]