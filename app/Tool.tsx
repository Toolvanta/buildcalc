"use client";

import { useState } from "react";
import { Field } from "#shared/ui";
import { landUnits, MARLA_OPTIONS } from "../lib/unitdesk/local";
import { UnitConverter } from "./_components/UnitConverter";

export function Tool() {
  const [marla, setMarla] = useState<number>(MARLA_OPTIONS[0]);

  return (
    <div>
      <UnitConverter
        units={landUnits(marla)}
        from="marla"
        to="sqft"
        extraFields={
          <Field label="1 marla =">
            <select value={marla} onChange={(e) => setMarla(Number(e.target.value))}>
              <option value={225}>225 sq ft (LDA, most housing societies)</option>
              <option value={272.25}>272.25 sq ft (traditional / revenue record)</option>
            </select>
          </Field>
        }
      />
      <p className="tk-muted">
        The size of a marla differs by city and authority: 225 sq ft is common in Lahore and most housing societies,
        while land revenue records use 272.25 sq ft (then 1 acre = 8 kanal). Check which one your document uses.
        1 kanal = 20 marla, 1 acre = 43,560 sq ft, 1 murabba = 25 acres.
      </p>
    </div>
  );
}
