import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Vote, RotateCcw, CheckCircle2 } from "lucide-react";

export default function VotingWebsite() {
  const options = useMemo(() => Array.from({ length: 15 }, (_, i) => i + 1), []);
  const [votes, setVotes] = useState(() => Object.fromEntries(options.map((n) => [n, 0])));
  const [selected, setSelected] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);
  const winner = useMemo(() => {
    const entries = Object.entries(votes);
    if (!entries.length) return null;
    return entries.reduce((best, current) => {
      const [bestKey, bestValue] = best;
      const [currentKey, currentValue] = current;
      if (currentValue > bestValue) return current;
      if (currentValue === bestValue && Number(currentKey) < Number(bestKey)) return current;
      return best;
    }, entries[0]);
  }, [votes]);

  const handleVote = () => {
    if (selected === null) return;
    setVotes((prev) => ({ ...prev, [selected]: prev[selected] + 1 }));
    setHasVoted(true);
  };

  const handleReset = () => {
    setVotes(Object.fromEntries(options.map((n) => [n, 0])));
    setSelected(null);
    setHasVoted(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-sky-100 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <Badge className="mb-3 rounded-full px-3 py-1 text-sm">Website Voting</Badge>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
                Pilih Nomor Favorit 1 sampai 15
              </h1>
              <p className="mt-2 max-w-2xl text-slate-600">
                Klik satu pilihan, lalu tekan tombol voting. Hasil suara akan langsung berubah.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 md:min-w-72">
              <Card className="rounded-2xl shadow-sm">
                <CardContent className="p-4">
                  <div className="text-sm text-slate-500">Total Suara</div>
                  <div className="text-2xl font-bold text-slate-900">{totalVotes}</div>
                </CardContent>
              </Card>
              <Card className="rounded-2xl shadow-sm">
                <CardContent className="p-4">
                  <div className="text-sm text-slate-500">Terpilih</div>
                  <div className="text-2xl font-bold text-slate-900">{selected ?? "-"}</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <Card className="rounded-3xl shadow-lg">
            <CardContent className="p-5 md:p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-900">Pilih Angka</h2>
                <Button variant="outline" className="rounded-full" onClick={handleReset}>
                  <RotateCcw className="mr-2 h-4 w-4" /> Reset
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-5">
                {options.map((num) => {
                  const active = selected === num;
                  return (
                    <motion.button
                      key={num}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelected(num)}
                      className={`rounded-2xl border p-4 text-center transition-all ${
                        active
                          ? "border-slate-900 bg-slate-900 text-white shadow-md"
                          : "border-slate-200 bg-white text-slate-800 hover:border-slate-400 hover:shadow-sm"
                      }`}
                    >
                      <div className="text-sm opacity-80">Pilihan</div>
                      <div className="mt-1 text-3xl font-bold">{num}</div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  onClick={handleVote}
                  disabled={selected === null}
                  className="rounded-full px-6"
                >
                  <Vote className="mr-2 h-4 w-4" /> Vote Sekarang
                </Button>
                {hasVoted && (
                  <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    Suara berhasil ditambahkan
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-lg">
            <CardContent className="p-5 md:p-6">
              <h2 className="text-xl font-semibold text-slate-900">Hasil Voting</h2>
              <p className="mt-1 text-sm text-slate-500">Ringkasan suara sementara</p>

              <div className="mt-5 space-y-4">
                {options.map((num) => {
                  const count = votes[num];
                  const percent = totalVotes === 0 ? 0 : (count / totalVotes) * 100;
                  return (
                    <div key={num} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-700">Pilihan {num}</span>
                        <span className="text-slate-500">
                          {count} suara {totalVotes > 0 ? `(${percent.toFixed(0)}%)` : ""}
                        </span>
                      </div>
                      <Progress value={percent} className="h-2" />
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl bg-slate-50 p-4">
                <div className="text-sm text-slate-500">Sementara unggul</div>
                <div className="text-2xl font-bold text-slate-900">
                  {winner ? `Pilihan ${winner[0]}` : "Belum ada suara"}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
