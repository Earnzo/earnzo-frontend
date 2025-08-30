import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import { useRouter } from "next/router";

export default function Dashboard() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    const phone = typeof window !== "undefined" ? localStorage.getItem("phone") : null;
    if (!phone) { router.push("/signup"); return; }
    (async () => {
      try {
        const res = await api(`/me/${phone}/`, { method: "GET" });
        setData(res);
      } catch (e: any) {
        setErr(e?.message || "error");
      }
    })();
  }, [router]);

  if (err) return <main className="p-10">Error: {err}</main>;
  if (!data) return <main className="p-10">Loading...</main>;

  return (
    <main className="min-h-screen p-6">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">Dashboard</h2>
        <p>User: {data.user.email} ({data.user.phone})</p>
        <h3 className="font-semibold mt-4">Balances</h3>
        <ul className="list-disc ml-6">
          {data.balances.map((b:any)=> <li key={b.asset}>{b.asset}: {b.amount}</li>)}
        </ul>
        <h3 className="font-semibold mt-4">Wallets</h3>
        <ul className="list-disc ml-6">
          {data.wallets.map((w:any)=> <li key={w.chain}>{w.chain}: <code>{w.address}</code></li>)}
        </ul>

        <form className="mt-6" onSubmit={async (e) => {
          e.preventDefault();
          const phone = localStorage.getItem("phone");
          const coin = (document.getElementById("coin") as HTMLSelectElement).value;
          const qty = Number((document.getElementById("qty") as HTMLInputElement).value);
          const inr = Number((document.getElementById("inr") as HTMLInputElement).value);
          const ref = (document.getElementById("ref") as HTMLInputElement).value;
          try{
            await api("/buy/", {
              method: "POST",
              body: JSON.stringify({ phone, coin, amount_coin: qty, amount_inr: inr, upi_reference: ref })
            });
            alert("Buy request submitted.");
            (document.getElementById("qty") as HTMLInputElement).value = "";
            (document.getElementById("inr") as HTMLInputElement).value = "";
            (document.getElementById("ref") as HTMLInputElement).value = "";
          } catch(e:any){
            alert("Buy failed: " + (e?.message || "error"));
          }
        }}>
          <h3 className="font-semibold mb-2">Buy Crypto (manual UPI)</h3>
          <select id="coin" className="border rounded p-2 mr-2">
            <option>USDT</option><option>TRX</option><option>BTC</option><option>ETH</option>
          </select>
          <input id="qty" type="number" step="0.000001" placeholder="Amount (coin)" className="border rounded p-2 mr-2"/>
          <input id="inr" type="number" step="0.01" placeholder="Amount (INR)" className="border rounded p-2 mr-2"/>
          <input id="ref" placeholder="UPI reference (optional)" className="border rounded p-2 mr-2"/>
          <button className="bg-black text-white p-2 rounded">Submit Buy</button>
        </form>
      </div>
    </main>
  );
}
