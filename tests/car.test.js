import test from "node:test";
import assert from "node:assert/strict";
import { driveCar } from "../src/car.js";

function makeBody() {
  const impulses = [];
  const torques = [];
  return {
    impulses,
    torques,
    rotation: () => ({ x: 0, y: 0, z: 0, w: 1 }),
    linvel: () => ({ x: 0, y: 0, z: 0 }),
    applyImpulse: (value) => impulses.push(value),
    applyTorqueImpulse: (value) => torques.push(value),
    setLinvel: () => {}
  };
}

test("el primer salto aplica impulso vertical en tierra", () => {
  const body = makeBody();
  driveCar(body, { grounded: true, jumpPressed: true }, 1 / 60);
  assert.ok(body.impulses.some((impulse) => impulse.y === 880));
});

test("el segundo salto aplica impulso vertical y dodge hacia delante", () => {
  const body = makeBody();
  driveCar(body, {
    grounded: false,
    doubleJumpPressed: true,
    throttle: 1,
    steer: 0
  }, 1 / 60);
  assert.ok(body.impulses.some((impulse) => impulse.y === 500 && impulse.z === -390));
});

test("el segundo salto permite dodge lateral", () => {
  const body = makeBody();
  driveCar(body, {
    grounded: false,
    doubleJumpPressed: true,
    throttle: 0,
    steer: 1
  }, 1 / 60);
  assert.ok(body.impulses.some((impulse) => impulse.y === 500 && impulse.x === 390));
});

test("el control aéreo aplica torque en los tres ejes", () => {
  const body = makeBody();
  driveCar(body, {
    grounded: false,
    airPitch: 1,
    airYaw: -1,
    airRoll: 0.5
  }, 1 / 60);
  assert.equal(body.torques.length, 1);
  assert.ok(body.torques[0].x > 0);
  assert.ok(body.torques[0].y < 0);
  assert.ok(body.torques[0].z > 0);
});

test("un delta cero no aplica impulsos", () => {
  const body = makeBody();
  driveCar(body, { grounded: true, throttle: 1, steer: 1 }, 0);
  assert.equal(body.impulses.length, 0);
  assert.equal(body.torques.length, 0);
});
