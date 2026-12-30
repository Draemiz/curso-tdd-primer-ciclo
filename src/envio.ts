export function calcularEnvio(total: number): number {
    if (total < 0) {
        throw new Error("El monto de la compra no puede ser negativo");
    }

    if (total < 50) return 5;
    if (total <= 100) return 3;
    return 0;
}
