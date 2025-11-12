import { exist } from "joi";
import { prisma } from "../prismaClient";

interface FacilityData {
    name: string;
    description?: string;
    kosId: string;
}

export const addFacility = async (data: FacilityData) => {
    const { name, description, kosId } = data;

    const kos = await prisma.kos.findUnique({
        where: { id: kosId },
    });
    if (!kos) {
        throw new Error("Kos dengan ID tersebut tidak ditemukan");
    }

    const existingFacility = await prisma.facility.findFirst({
        where: {
        name,
        kosId,
        },
    });
    if (existingFacility) {
        throw new Error("Fasilitas dengan nama tersebut sudah ada di kos ini");
    }

    const facility = await prisma.facility.create({
        data: {
            name,
            description,
            kosId
        }
    });

    return { facility };
}

export const listFacilitiesByKos = async (kosId: string) => {
    const kos = await prisma.kos.findUnique({
        where: { id: kosId },
    })
    if (!kos) {
        throw new Error("Kos dengan ID tersebut tidak ditemukan");
    }

    const facilities = await prisma.facility.findMany({
        where: { kosId },
    });
    return { facilities };
}

export const updateFacility = async (id: string, data: Partial<FacilityData>) => {
    const facility = await prisma.facility.findUnique({
        where: { id },
    });
    if (!facility) {
        throw new Error("Fasilitas dengan ID tersebut tidak ditemukan");
    }

    const updatedFacility = await prisma.facility.update({
        where: { id },
        data,    
    });
    return { updatedFacility };
}

export const deleteFacility = async (id: string) => {
    const facility = await prisma.facility.findUnique({
        where: { id },
    });
    if (!facility) {
        throw new Error("Fasilitas dengan ID tersebut tidak ditemukan");
    }

    const deletedFacility = await prisma.facility.delete({
        where: { id },
    });
    return { deletedFacility };
}