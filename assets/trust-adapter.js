
import { TrustAdapter } from
  "https://esm.sh/@tronweb3/tronwallet-adapter-trust@1.3.0";

const trustAdapter = new TrustAdapter({
  openAppWithDeeplink: false
});

window.trustTronAdapter = trustAdapter;

window.connectTrustTron = async function () {
  try {
    await trustAdapter.connect();

    const address = trustAdapter.address;

    if (!address) {
      throw new Error("No TRON address returned");
    }

    console.log("Trust Wallet connected:", address);

    return {
      connected: true,
      address
    };

  } catch (error) {
    console.error("Trust Wallet connection failed:", error);
    throw error;
  }
};
