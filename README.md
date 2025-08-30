# Experimenting with SCALE codec encoding/decoding

Low-level SCALE encoding

```shell
curl -H "Content-Type: application/json" \
-d '{"id":1, "jsonrpc":"2.0", "method": "state_getMetadata"}' \
https://rpc.polkadot.io >> state.json
```

```shell
cat state.json | jq '.result' >> state.binary
```


Decode from Scale Codec(Low-level library)
https://www.npmjs.com/package/as-scale-codec