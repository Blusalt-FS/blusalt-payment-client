import { Wallet } from '../src';

// Set BLUSALT_API_URL, BLUSALT_API_KEY and BLUSALT_TEST_WALLET_REFERENCE in your environment (use the sandbox, not production).

const blusaltWallet = new Wallet({ apiKey: process.env.BLUSALT_API_KEY });
(async () => {
    console.log('transfer');
    try{
        const response = await  blusaltWallet.transfer({
            wallet_reference: process.env.BLUSALT_TEST_WALLET_REFERENCE as string,
            currency: "NGN",
            destination: {
                type: "bank",
                recipient: "0215874172",
                bank_code: "058"
            },
            amount: 200,
            narration: "james test"
        });

        // const response = await blusaltWallet.getWallet(process.env.BLUSALT_TEST_WALLET_REFERENCE as string);
        console.log(response);


    } catch (e) {
        console.log(e.response || e);
    }

})();
