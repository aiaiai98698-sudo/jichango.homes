import { describe, it, expect } from 'vitest';
import {
  calculateBudget,
  calculateUnitTrafficCost,
  estimateMonthlyTrafficGb,
  calculateMultiplierUsage,
  convertBandwidth
} from '../docs/.vitepress/theme/utils/calculators';

describe('O-Compare Calculators', () => {
  it('calculates Guangsuyun yearly plan budget correctly (99 CNY / 12 = 8.25)', () => {
    const res = calculateBudget(99, 'yearly');
    expect(res.valid).toBe(true);
    expect(res.actualPaymentCny).toBe(99);
    expect(res.monthlyEquivalentCny).toBe(8.25);
    expect(res.annualEstimatedCny).toBe(99);
  });

  it('keeps one-time plans separate without monthly equivalent fabrication', () => {
    const res = calculateBudget(147, 'one_time');
    expect(res.valid).toBe(true);
    expect(res.actualPaymentCny).toBe(147);
    expect(res.monthlyEquivalentCny).toBeNull();
    expect(res.annualEstimatedCny).toBeNull();
  });

  it('rejects negative or NaN budget input', () => {
    expect(calculateBudget(-10, 'monthly').valid).toBe(false);
    expect(calculateBudget(Number.NaN, 'monthly').valid).toBe(false);
  });

  it('calculates unit traffic cost separately for periodic vs one_time', () => {
    const periodic = calculateUnitTrafficCost(99, 69, 'periodic', 12);
    expect(periodic.valid).toBe(true);
    expect(periodic.cnyPerGb).toBeCloseTo(0.1196, 3);

    const oneTime = calculateUnitTrafficCost(147, 247, 'one_time');
    expect(oneTime.valid).toBe(true);
    expect(oneTime.cnyPerGb).toBeCloseTo(0.5951, 3);

    expect(calculateUnitTrafficCost(100, 0, 'periodic', 1).valid).toBe(false);
  });

  it('estimates monthly traffic with valid bounds and rejects 0 devices', () => {
    const res = estimateMonthlyTrafficGb({
      webHoursPerDay: 4,
      hdVideoHoursPerDay: 1,
      uhdVideoHoursPerDay: 0,
      aiRequestsPerDay: 50,
      devicesCount: 2
    });
    expect(res.valid).toBe(true);
    expect(res.monthlyEstimatedGb).toBeGreaterThan(80);
    expect(
      estimateMonthlyTrafficGb({
        webHoursPerDay: 2,
        hdVideoHoursPerDay: 0,
        uhdVideoHoursPerDay: 0,
        aiRequestsPerDay: 0,
        devicesCount: 0
      }).valid
    ).toBe(false);
  });

  it('computes traffic multiplier usage accurately', () => {
    const r = calculateMultiplierUsage(50, 2);
    expect(r.valid).toBe(true);
    expect(r.billedTrafficGb).toBe(100);
    expect(calculateMultiplierUsage(50, -1).valid).toBe(false);
  });

  it('converts Mbps, Gbps, and MB/s accurately (2.5Gbps = 312.5 MB/s theoretical)', () => {
    const r = convertBandwidth(2.5, 'Gbps');
    expect(r.valid).toBe(true);
    expect(r.mbps).toBe(2500);
    expect(r.theoreticalMBs).toBe(312.5);
    const r2 = convertBandwidth(50, 'MB/s');
    expect(r2.valid).toBe(true);
    expect(r2.mbps).toBe(400);
  });
});
