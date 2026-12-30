import { describe, expect, it } from "vitest";
import { calcularEnvio } from "../src/envio.js";

describe("calcularEnvio", () => {
    it("debe cobrar $5 para una compra de $20", () => {
        expect(calcularEnvio(20)).toBe(5);
    });

    it("debe cobrar $3 para una compra de $70", () => {
        expect(calcularEnvio(70)).toBe(3);
    });

    it("debe ofrecer envío gratis para una compra de $150", () => {
        expect(calcularEnvio(150)).toBe(0);
    });

    it("debe rechazar compras con valores negativos", () => {
        expect(() => calcularEnvio(-20)).toThrow();
    });
});
