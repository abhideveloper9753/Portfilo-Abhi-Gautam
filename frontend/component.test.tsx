import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import assert from "node:assert/strict";
import Graph from "./app/graph";
import { projects, match } from "./app/data";
test("graph fallback", () =>
  assert.match(renderToStaticMarkup(<Graph />), /ellipse/));
test("project search", () =>
  assert.deepEqual(
    projects.filter((p) => match(p, "zustand")).map((p) => p.id),
    ["crm"],
  ));
