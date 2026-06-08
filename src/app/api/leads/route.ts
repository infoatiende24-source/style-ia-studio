import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, whatsapp, email, selectedStyle, desiredChange } = body;

    if (!name || !whatsapp) {
      return NextResponse.json(
        { error: "Nombre y WhatsApp son obligatorios" },
        { status: 400 }
      );
    }

    const phoneRegex = /^\+?[\d\s-]{6,20}$/;
    if (!phoneRegex.test(whatsapp)) {
      return NextResponse.json(
        { error: "Formato de WhatsApp no valido" },
        { status: 400 }
      );
    }

    console.log("New lead captured:", {
      name,
      whatsapp,
      email,
      selectedStyle,
      desiredChange,
    });

    return NextResponse.json(
      { success: true, message: "Solicitud recibida correctamente" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error capturing lead:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
