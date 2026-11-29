import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateConstructionEstimate,
  calculateTransportLoadPlan,
  calculateGrainLot,
  formatWhatsAppEstimate,
} from './calculations';

test('calculates RCC roof slab quantities accurately and scales with thickness', () => {
  const slab5 = calculateConstructionEstimate({
    stage: 'slab',
    areaSqFt: 1000,
    cementBrandId: 'wonder-cement',
    slabThickness: 5,
  });
  const slab6 = calculateConstructionEstimate({
    stage: 'slab',
    areaSqFt: 1000,
    cementBrandId: 'wonder-cement',
    slabThickness: 6,
  });

  const cement5 = slab5.rows.find((r) => r.product.id === 'wonder-cement');
  const cement6 = slab6.rows.find((r) => r.product.id === 'wonder-cement');
  assert.ok(cement5 && cement6);
  assert.equal(cement5.quantity, 85);
  assert.equal(cement6.quantity, 102);
});

test('calculates steel bar weight using IS D^2/162 formula for 12m bars', () => {
  const res = calculateConstructionEstimate({
    stage: 'steel-weight',
    areaSqFt: 1000,
    cementBrandId: 'ultratech-cement',
    steelDiameterMm: 12,
    steelBarCount: 100,
  });

  // 12^2 / 162 * 12m * 100 bars = 1066.67 -> ceil 1067 kg
  const rods = res.rows.find((r) => r.product.id === 'iron-rods');
  const wire = res.rows.find((r) => r.product.id === 'iron-wire');
  assert.ok(rods && wire);
  assert.equal(rods.quantity, 1067);
  assert.equal(wire.quantity, 11);
});

test('calculates transport payload tonnage and recommends right vehicle class', () => {
  const light = calculateTransportLoadPlan({
    cementBags: 20,
    steelQuintals: 5,
    stoneLoads: 0,
    needsDumperUnloading: false,
  });
  assert.equal(light.totalTons, 1.5);
  assert.match(light.vehicleClassEn, /Light Commercial/i);

  const medium = calculateTransportLoadPlan({
    cementBags: 80,
    steelQuintals: 15,
    stoneLoads: 0,
    needsDumperUnloading: false,
  });
  assert.equal(medium.totalTons, 5.5);
  assert.match(medium.vehicleClassEn, /Tractor-Trolley/i);

  const dumper = calculateTransportLoadPlan({
    cementBags: 0,
    steelQuintals: 0,
    stoneLoads: 2,
    needsDumperUnloading: true,
  });
  assert.equal(dumper.totalTons, 5);
  assert.match(dumper.vehicleClassEn, /Dumper/i);
});

test('calculates grain lot weight in kg, quintals, and metric tons', () => {
  const lot = calculateGrainLot({ sackCount: 80, sackWeightKg: 50 });
  assert.equal(lot.totalKg, 4000);
  assert.equal(lot.totalQuintals, 40);
  assert.equal(lot.totalMetricTons, 4);
});

test('formatted WhatsApp estimate contains HSN codes and zero rupee symbols', () => {
  const est = calculateConstructionEstimate({
    stage: 'pcc',
    areaSqFt: 800,
    cementBrandId: 'ultratech-cement',
    pccThickness: 4,
  });
  const msg = formatWhatsAppEstimate(est, { name: 'Ramesh', site: 'Sahaswan' });
  assert.match(msg, /UltraTech Cement/);
  assert.match(msg, /HSN 2523/);
  assert.equal(msg.includes('₹'), false);
});
