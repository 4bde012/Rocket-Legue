export function createCarBody(RAPIER, world, position = { x: 0, y: 1.1, z: 12 }) {
  const bodyDesc = RAPIER.RigidBodyDesc.dynamic()
    .setTranslation(position.x, position.y, position.z)
    .setLinearDamping(0.12)
    .setAngularDamping(2.4)
    .enabledRotations(true, true, true);

  const body = world.createRigidBody(bodyDesc);
  const collider = RAPIER.ColliderDesc.cuboid(1.05, 0.45, 1.8)
    .setMass(100)
    .setFriction(1.25)
    .setRestitution(0.08);
  world.createCollider(collider, body);
  return body;
}

const clamp = (value, min = -1, max = 1) => Math.max(min, Math.min(max, value));

export function driveCar(body, input, dt) {
  const step = Math.max(0, Math.min(dt, 1 / 20));
  if (step === 0) return;

  const throttle = clamp(input.throttle ?? 0);
  const steer = clamp(input.steer ?? 0);
  const grounded = Boolean(input.grounded);
  const drifting = Boolean(input.drift && grounded);
  const boost = Boolean(input.boost && throttle > 0);

  const rotation = body.rotation();
  const yaw = Math.atan2(
    2 * (rotation.w * rotation.y + rotation.x * rotation.z),
    1 - 2 * (rotation.y * rotation.y + rotation.z * rotation.z)
  );
  const forward = { x: -Math.sin(yaw), z: -Math.cos(yaw) };
  const right = { x: Math.cos(yaw), z: -Math.sin(yaw) };
  const velocity = body.linvel();
  const forwardSpeed = velocity.x * forward.x + velocity.z * forward.z;
  const lateralSpeed = velocity.x * right.x + velocity.z * right.z;
  const speed = Math.hypot(velocity.x, velocity.z);

  // Acceleration is predictable at low speed and tapers gently near top speed.
  const maxSpeed = boost ? 34 : 24;
  const acceleration = boost ? 165 : 105;
  const speedFactor = Math.max(0.18, 1 - Math.max(0, forwardSpeed) / maxSpeed);
  body.applyImpulse({
    x: forward.x * throttle * acceleration * speedFactor * step,
    y: 0,
    z: forward.z * throttle * acceleration * speedFactor * step
  }, true);

  if (grounded) {
    // Grip removes sideways sliding; handbrake deliberately loosens the rear.
    const grip = drifting ? 2.1 : 9.5;
    const lateralCorrection = clamp(grip * step, 0, 0.42);
    body.applyImpulse({
      x: -right.x * lateralSpeed * 100 * lateralCorrection,
      y: 0,
      z: -right.z * lateralSpeed * 100 * lateralCorrection
    }, true);

    // Steering authority grows with speed, while remaining controllable when reversing.
    const direction = Math.abs(forwardSpeed) > 0.35 ? Math.sign(forwardSpeed) : 1;
    const steeringAuthority = 0.28 + Math.min(speed / 15, 1.15);
    body.applyTorqueImpulse({
      x: 0,
      y: steer * direction * steeringAuthority * (drifting ? 25 : 19) * step,
      z: 0
    }, true);

    if (Math.abs(throttle) < 0.02 && speed > 0.2) {
      const rollingDrag = clamp(1.15 * step, 0, 0.08);
      body.applyImpulse({
        x: -velocity.x * 100 * rollingDrag,
        y: 0,
        z: -velocity.z * 100 * rollingDrag
      }, true);
    }
  } else {
    // Three independent air axes allow recoveries, aerial turns and flips.
    const pitch = clamp(input.airPitch ?? 0);
    const roll = clamp(input.airRoll ?? 0);
    const yawControl = clamp(input.airYaw ?? 0);
    body.applyTorqueImpulse({
      x: pitch * 42 * step,
      y: yawControl * 25 * step,
      z: roll * 42 * step
    }, true);
  }

  if (input.jumpPressed && grounded) {
    body.applyImpulse({ x: 0, y: 880, z: 0 }, true);
  }

  if (input.doubleJumpPressed && !grounded) {
    // Directional dodge with a small vertical lift for readable, responsive aerial play.
    const forwardInput = clamp(input.throttle ?? 0);
    const sideInput = clamp(input.steer ?? 0);
    const dodgeLength = Math.hypot(forwardInput, sideInput);
    const dodgeScale = dodgeLength > 1 ? 1 / dodgeLength : 1;
    body.applyImpulse({
      x: (forward.x * forwardInput + right.x * sideInput) * 390 * dodgeScale,
      y: 500,
      z: (forward.z * forwardInput + right.z * sideInput) * 390 * dodgeScale
    }, true);
    if (dodgeLength > 0.12) {
      body.applyTorqueImpulse({
        x: forwardInput * 42,
        y: 0,
        z: -sideInput * 42
      }, true);
    }
  }

  // Limit horizontal velocity without flattening vertical jumps or aerial control.
  const current = body.linvel();
  const horizontalSpeed = Math.hypot(current.x, current.z);
  const limit = boost ? 34 : 24;
  if (horizontalSpeed > limit) {
    const scale = limit / horizontalSpeed;
    body.setLinvel({
      x: current.x * scale,
      y: current.y,
      z: current.z * scale
    }, true);
  }
}
