"use client";

import { useState } from "react";

const zones = ["Asia/Kolkata", "Europe/London", "Asia/Dubai", "America/Toronto", "Australia/Sydney"];

export default function ToeflTimePlanner() {
  const [date, setDate] = useState("");
  const [zone, setZone] = useState(zones[0]);
  const [converted, setConverted] = useState("");
  return <div className="rounded-2xl border border-[#d7d5e0] bg-white p-5">
    <h3 className="text-xl font-bold text-[#202c3b]">Plan your class time</h3>
    <p className="mt-2 text-sm text-[#536170]">Choose a date and time in your local time zone to see it in the selected zone.</p>
    <label className="mt-4 block text-sm font-semibold">Local date and time
      <input type="datetime-local" value={date} onChange={event => { setDate(event.target.value); setConverted(""); }} className="mt-1 block w-full rounded-lg border border-[#d7d5e0] p-2" />
    </label>
    <label className="mt-3 block text-sm font-semibold">Destination time zone
      <select value={zone} onChange={event => { setZone(event.target.value); setConverted(""); }} className="mt-1 block w-full rounded-lg border border-[#d7d5e0] p-2">
        {zones.map(item => <option key={item}>{item}</option>)}
      </select>
    </label>
    <button type="button" disabled={!date} onClick={() => setConverted(new Intl.DateTimeFormat("en-GB", { timeZone: zone, dateStyle: "full", timeStyle: "short" }).format(new Date(date)))}
      className="mt-4 rounded-lg bg-[#6040a0] px-4 py-2 font-semibold text-white disabled:opacity-50">Convert time</button>
    {converted && <p className="mt-3 rounded-lg bg-[#f0eafa] p-3 text-[#40266f]" role="status">{converted}</p>}
  </div>;
}
