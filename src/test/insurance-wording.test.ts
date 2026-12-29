import { describe, expect, it } from "vitest";
import { INSURANCES_BY_STATE, planStatusMessage, isSelfPay } from "@/data/insurances";

describe("insurance checker wording", () => {
  it("describes a listed carrier as contracted, per state", () => {
    expect(planStatusMessage("Aetna", "Arizona")).toBe("HMHS is contracted with Aetna in Arizona.");
    expect(planStatusMessage("Medicare", "Iowa")).toBe("HMHS is contracted with Medicare in Iowa.");
  });

  it("never describes self-pay as a contracted insurer", () => {
    expect(planStatusMessage("Cashpay", "Arizona")).toBe("Self-pay is available in Arizona.");
    expect(planStatusMessage("Cashpay", "Iowa")).toBe("Self-pay is available in Iowa.");
  });

  it("excludes Blue Cross Blue Shield from Iowa", () => {
    expect(INSURANCES_BY_STATE.Iowa).not.toContain("BlueCross BlueShield");
    expect(INSURANCES_BY_STATE.Iowa).not.toContain("Wellmark Blue Cross Blue Shield of Iowa");
  });

  it("retains Blue Cross Blue Shield in Arizona", () => {
    expect(INSURANCES_BY_STATE.Arizona).toContain("BlueCross BlueShield");
  });

  it("keeps the exact Iowa options and unchanged Arizona list", () => {
    expect(INSURANCES_BY_STATE.Arizona).toEqual([
      "Aetna", "BlueCross BlueShield", "Cigna", "Curative", "Humana",
      "Medicare", "UnitedHealthcare", "Tricare", "MultiPlan PHCS", "Cashpay",
    ]);
    expect(INSURANCES_BY_STATE.Iowa).toEqual([
      "Medicare", "Aetna", "Cigna", "Cashpay",
    ]);
    expect(INSURANCES_BY_STATE.Iowa.filter(isSelfPay)).toEqual(["Cashpay"]);
  });
});
