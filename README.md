# mergit-demo

A small, real repository used to demonstrate [Mergit](https://github.com/odiseo159-beep/mergit).

Mergit is a trustless bounty protocol on GIWA Chain. A protocol locks a bounty
on-chain, a developer opens a pull request, and a verification agent checks the
work and releases the payment.

This repository is the work side of that loop. It has real tests and real CI, so
the agent has something real to verify: it reads the merged pull request, checks
that the CI for its head commit is green, hashes the evidence, and settles the
escrow.

```bash
npm test
```

Nothing here is a mock. If the tests fail, the agent does not pay.

## Paid on merge

`.github/workflows/mergit.yml` runs the Mergit agent when a pull request is merged or
its CI finishes. To claim a bounty, a pull request says which one in its description:

```
Bounty: #5
```

The payout goes to the author's wallet as registered in `mergit.json`. On payment the
agent comments on the pull request with the amount, the evidence hash and the
transaction on GIWA Sepolia.

New here? See [CONTRIBUTING.md](CONTRIBUTING.md) for how to get paid.
## Library

`src/split.js` holds the payout maths, mirroring the escrow contract. Amounts are
`bigint` wei; the fee is in basis points (150 = 1.5%, the rate on GIWA Sepolia,
capped at 500 = 5%).

```js
import { split, grossFor } from "./src/split.js";

// Split a locked bounty into the developer's payout and the protocol fee.
split(500000000000000n, 150);
// { payout: 492500000000000n, fee: 7500000000000n }

// Work out the smallest amount to lock so the developer receives a target.
grossFor(492500000000000n, 150);
// 499999999999999n — one wei less than the round 0.0005 ETH still pays in full.
```

`grossFor` rounds up because `split` rounds the fee down, so the payout is a
ceiling function of the locked amount: the smallest lock that clears the target
is the one to ask for, never a wei more.
