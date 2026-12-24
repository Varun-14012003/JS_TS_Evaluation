class InvalidPromoCode extends Error {
    constructor(code) {
        super(`Invalid promo code: ${code}`);
        this.name = "InvalidPromoCode";
    }
}

function applyPromoCode(passenger, promoCode) {
    const validPromoCodes = ["FLY10"];

    if (!validPromoCodes.includes(promoCode)) {
        throw new InvalidPromoCode(promoCode);
    }

    console.log(`${passenger} applied promo code ${promoCode} at checkout.`);
}

const passenger = "P001";

try {
    applyPromoCode(passenger, "NOTVALID");
} catch (error) {
    if (error instanceof InvalidPromoCode) {
        console.error(`Checkout failed for ${passenger}: ${error.message}`);
    } else {
        throw error;
    }
}