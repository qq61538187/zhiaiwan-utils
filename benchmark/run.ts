import { performance } from 'node:perf_hooks';

interface Bench {
  name: string;
  run: () => void;
}

const benches: Bench[] = [];

const ITERATIONS = 1_000;

function measure(bench: Bench): void {
  // 预热
  for (let i = 0; i < 50; i++) {
    bench.run();
  }
  const start = performance.now();
  for (let i = 0; i < ITERATIONS; i++) {
    bench.run();
  }
  const elapsed = performance.now() - start;
  const opsPerSec = (ITERATIONS / elapsed) * 1000;
  console.log(
    `${bench.name.padEnd(20)} ${elapsed.toFixed(2)}ms  (${opsPerSec.toFixed(0)} ops/sec)`,
  );
}

console.log(`运行 ${benches.length} 个基准测试，每个 ${ITERATIONS} 次迭代\n`);
for (const bench of benches) {
  measure(bench);
}
