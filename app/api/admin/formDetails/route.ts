import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import FormDetails from "@/app/Model/Form";
import axios from "axios";
import { Tokenchecker } from "@/app/lib/auth";
import { parsePhoneNumberFromString } from "libphonenumber-js/min";

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json();
    const { path, data } = body;

    if (!path) {
      return NextResponse.json({ error: "Path is required" }, { status: 400 });
    }

    const { fullName, name, email, phone, mobile, interest, city, ...remainingData } =
      data || {};
    const receivedAt = new Date();

    const contactNumber = phone || mobile;
    let countryCode: string | undefined;

    if (contactNumber !== undefined && contactNumber !== null) {
      const number = String(contactNumber).trim();
      const isInternational = number.startsWith("+");
      const parsed = isInternational ? parsePhoneNumberFromString(number, { extract: false }) : undefined;
      const valid = isInternational
        ? parsed?.isValid()
        : number.replace(/\D/g, "").length === 10;
      if (!valid) {
        return NextResponse.json(
          { message: "Enter a valid phone or mobile number, including the country code for international numbers" },
          { status: 400 },
        );
      }
      if (parsed) countryCode = `+${parsed.countryCallingCode}`;
    }

    await connectDB();
    const newForm = await FormDetails.create({
      path,
      data: { ...data, ...(countryCode && { countryCode }) },
      createdAt: receivedAt,
    });

    const leadPayload = {
      fullName: fullName || name,
      email,
      phone: contactNumber,
      coursePreference: interest,
      city,
      source: "website",
      website: "ooshasPrep",
      extraDetails: {
        ...remainingData,
        referenceUrl: path,
        receivedAt: receivedAt.toISOString(),
        ...(countryCode && { countryCode }),
      },
    };

    try {
      const apiResponse = await axios.post(
        "https://server.gatewayabroadeducations.com/api/v1/leads",
        leadPayload,
      );

      console.log("Gateway Abroad Lead:", apiResponse.data);

      return NextResponse.json(
        {
          success: true,
          message: "Form created and lead submitted successfully",
          form: newForm,
          lead: apiResponse.data,
        },
        {
          status: 201,
        },
      );
    } catch (apiError: any) {
      console.error(
        "Gateway Abroad API Error:",
        apiError?.response?.data || apiError.message,
      );

      return NextResponse.json(
        {
          success: true,
          message: "Form saved successfully, but lead API submission failed",
          form: newForm,
          leadApiSuccess: false,
          apiError:
            apiError?.response?.data?.message ||
            apiError?.message ||
            "Lead API failed",
        },
        {
          status: 201,
        },
      );
    }
  } catch (error: any) {
    console.error("POST Form Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message || "Something went wrong",
      },
      {
        status: 500,
      },
    );
  }
}

export async function GET(req: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);

    const path = searchParams.get("path");

    // Get single form by path
    if (path) {
      const form = await FormDetails.findOne({
        path,
      }).lean();

      if (!form) {
        return NextResponse.json(
          {
            error: "Form not found",
          },
          {
            status: 404,
          },
        );
      }

      return NextResponse.json(
        {
          success: true,
          form,
        },
        {
          status: 200,
        },
      );
    }

    // Get all forms
    const forms = await FormDetails.find({})
      .sort({
        createdAt: -1,
      })
      .lean();

    return NextResponse.json(
      {
        success: true,
        count: forms.length,
        forms,
      },
      {
        status: 200,
      },
    );
  } catch (error: any) {
    console.error("GET Form Error:", error);

    return NextResponse.json(
      {
        error: error.message || "Something went wrong",
      },
      {
        status: 500,
      },
    );
  }
}

// DELETE handler
export async function DELETE(req: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    const body = await req.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json(
        { error: "Lead ID is required" },
        { status: 400 },
      );
    }

    // Find and delete the lead by ID
    const deletedLead = await FormDetails.findByIdAndDelete(id);

    if (!deletedLead) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    return NextResponse.json(
      {
        success: true,
        message: "Lead deleted successfully",
        deletedLead,
      },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("DELETE Form Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message || "Something went wrong",
      },
      { status: 500 },
    );
  }
}
