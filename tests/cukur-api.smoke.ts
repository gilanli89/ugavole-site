// NODE_OPTIONS=--conditions=react-server tsx tests/cukur-api.smoke.ts
// The production Next handlers use the actual Supabase query builder against
// a process-local PostgREST fixture. No network or real garage is used.
import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { POST as begin } from "../src/app/api/oyunlar/cukur-rallisi/start/route";
import { GET as leaderboard } from "../src/app/api/oyunlar/cukur-rallisi/leaderboard/route";
import { POST as finish } from "../src/app/api/oyunlar/cukur-rallisi/finish/route";
import { drive } from "./helpers/cukur-driver";
import { drive as drive4 } from "./helpers/legacy-v4-driver";
import { totalScore } from "../src/components/games/cukur-rallisi/replay";
import { totalScore as score4 } from "../src/components/games/cukur-rallisi/legacy-v4-replay";

const origin = "https://rally.invalid";
const request = (path: string, body: unknown, cookie = "") =>
  new Request(origin + "/api/oyunlar/cukur-rallisi/" + path, {
    method: "POST",
    headers: {
      origin,
      "sec-fetch-site": "same-origin",
      cookie,
      "content-type": "application/json",
    },
    body: JSON.stringify(body),
  });
type Run = {
  id: string;
  nickname: string;
  seed: number;
  garage_id: string;
  version: number;
  vehicle_id: string;
  distance: number | null;
  won: boolean | null;
  score: number | null;
  started_at: string;
};

test("Çukur Rallisi • v4/v5/v6 kayıtları için garaj, doğrulama ve tekrarsız puan", async (t) => {
  const env = { ...process.env };
  Object.assign(process.env, {
    NEXT_PUBLIC_SUPABASE_URL: origin,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: "local-fixture",
    SUPABASE_SERVICE_ROLE_KEY: "local-fixture",
    UGC_RATE_LIMIT_SECRET: randomUUID(),
    APP_ORIGIN: origin,
  });
  const runs = new Map<string, Run>();
  let points = 0,
    stamps = 0,
    finishes = 0;
  const original = globalThis.fetch;
  t.after(() => {
    globalThis.fetch = original;
    process.env = env;
  });
  globalThis.fetch = async (input, init) => {
    const req = new Request(input, init);
    const { origin: host, pathname, searchParams: q } = new URL(req.url);
    assert.equal(host, origin);
    const path = pathname.replace("/rest/v1/", "");
    if (path === "rpc/begin_cukur_rallisi_v4") {
      const p = await req.json();
      if (p.p_vehicle === "simsek")
        return Response.json({ message: "vehicle_locked" }, { status: 400 });
      const id = randomUUID();
      runs.set(id, {
        id,
        nickname: p.p_nickname,
        seed: p.p_seed,
        vehicle_id: p.p_vehicle,
        garage_id: p.p_garage_id,
        version: 4,
        started_at: new Date(Date.now() - 600000).toISOString(),
        score: null,
        distance: null,
        won: null,
      });
      return Response.json(id);
    }
    if (path === "cukur_rallisi_runs") {
      const run = runs.get(q.get("id")?.slice(3) ?? "");
      if (req.method === "PATCH") {
        assert.ok(run);
        assert.equal(q.get("garage_id"), "eq." + run.garage_id);
        assert.equal(q.get("version"), "eq.4");
        assert.equal(q.get("score"), "is.null");
        const fields = await req.json();
        assert.deepEqual(
          fields,
          stamps === 0 ? { distance: 0 } : { distance: 0, won: false },
        );
        run.won = fields.won ?? null;
        run.distance = 0;
        stamps++;
        return Response.json({ id: run.id });
      }
      assert.ok(q.get("select")?.split(",").includes("nickname"));
      assert.ok(q.get("select")?.split(",").includes("won"));
      return Response.json(run ? [run] : []);
    }
    if (path === "rpc/finish_cukur_rallisi_v4") {
      const p = await req.json();
      const run = runs.get(p.p_run_id);
      assert.ok(run);
      assert.equal(p.p_garage_id, run.garage_id);
      assert.equal(p.p_distance, 30);
      assert.ok(p.p_won);
      assert.equal(run.score, null);
      run.score = p.p_score;
      run.distance = p.p_distance;
      finishes++;
      points += p.p_score;
      return Response.json({ saved: true, score: p.p_score, points });
    }
    if (path === "cukur_rallisi_leaderboard") {
      assert.equal(q.get("nickname"), "not.ilike.juju26");
      assert.equal(q.get("limit"), "10");
      return Response.json([
        { nickname: "Yolcu", score: 200, distance: 2, won: false },
      ]);
    }
    if (path === "cukur_rallisi_garages") return Response.json([{ points }]);
    throw Error("unexpected path " + path);
  };
  for (const version of [undefined, 2, 3, 4, 5, 6]) {
    for (const nickname of ["juju26", " JuJu26 "]) {
      const response = await begin(
        request("start", { nickname, vehicle: "ada", version }),
      );
      assert.equal(response.status, 403);
      assert.equal(response.headers.get("set-cookie"), null);
      assert.equal((await response.json()).id, undefined);
    }
  }
  assert.equal(runs.size, 0);
  const board = await leaderboard();
  assert.equal(board.status, 200);
  assert.equal((await board.json()).entries[0].nickname, "Yolcu");

  const name = "Sürüş testi";
  assert.equal(
    (
      await begin(
        request("start", { nickname: name, vehicle: "simsek", version: 5 }),
      )
    ).status,
    403,
  );
  assert.equal(
    (
      await begin(
        request("start", { nickname: name, vehicle: "ada", version: 99 }),
      )
    ).status,
    400,
  );
  for (const version of [4, 5, 6]) {
    const started = await begin(
      request("start", { nickname: name, vehicle: "aile", version }),
    );
    assert.equal(started.status, 200);
    const data = await started.json();
    const cookie = started.headers.get("set-cookie")!.split(";")[0];
    const run = runs.get(data.id)!;
    assert.equal(data.version, version);
    assert.equal(run.distance, version >= 5 ? 0 : null);
    const route =
      version === 6
        ? drive(data.seed, "aile", { noBelt: true, reward: true })
        : version === 5
          ? drive(data.seed, "aile", { noBelt: true, phone: true, rules: 5 })
          : drive4(data.seed, "aile");
    const expected =
      version >= 5
        ? totalScore(route.s as Parameters<typeof totalScore>[0])
        : score4(route.s as Parameters<typeof score4>[0]);
    const body = {
      runId: data.id,
      frames: route.frame,
      inputs: route.inputs,
      score: 123456789,
    };
    assert.equal((await finish(request("finish", body))).status, 403);
    const stamp = run.started_at;
    run.started_at = new Date().toISOString();
    assert.equal((await finish(request("finish", body, cookie))).status, 400);
    run.started_at = stamp;
    assert.equal(
      (
        await finish(
          request(
            "finish",
            { ...body, inputs: [[0, "gas-on"]], frames: 5 },
            cookie,
          ),
        )
      ).status,
      400,
    );
    // A pre-existing run with the reserved name may not earn points,
    // even if a client submits a different nickname along with the replay.
    const earned = points;
    run.nickname = "JUJU26";
    const reserved = await finish(
      request("finish", { ...body, nickname: name }, cookie),
    );
    assert.equal(reserved.status, 403);
    assert.equal(run.score, null);
    assert.equal(points, earned);
    run.nickname = name;
    if (version === 6) {
      assert.equal(run.won, false);
      assert.ok("bonusPoints" in route.s && route.s.bonusPoints > 0);
      const retired = { ...body, inputs: [[0, "call-friend"], ...body.inputs] };
      assert.equal(
        (await finish(request("finish", retired, cookie))).status,
        400,
      );
      const skipped = {
        ...body,
        inputs: body.inputs.filter(([, action]) => action !== "watch-video"),
      };
      assert.equal(
        (await finish(request("finish", skipped, cookie))).status,
        400,
      );
      assert.equal(points, earned);
    }
    const result = await finish(request("finish", body, cookie));
    assert.equal(result.status, 200);
    const saved = await result.json();
    assert.equal(saved.score, expected);
    const again = await finish(request("finish", body, cookie));
    assert.deepEqual(await again.json(), saved);
  }
  assert.equal(stamps, 2);
  assert.equal(finishes, 3);
});
