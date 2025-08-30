import {Bool} from "@polkadot/types-codec";

async function main(): Promise<void> {

    console.log("scale encoding");


}

async function encode(unEncoded: any): Promise<any> {
    // ScaleMap
    const scaleMap = new Map<number, Bool>();

    // Bool
    if(typeof unEncoded === "boolean"){
        let byteValRaw = unEncoded ? 0x01 : 0x00;
        return new Uint8Array([byteValRaw]);
    }



}

// Invoke main function
main()
    .catch(error => {
        console.error(error);
    })
    .then(() => {
        console.log("\n Execution complete \n");
    })
    .finally(() => {
        process.exit(0);
    });
