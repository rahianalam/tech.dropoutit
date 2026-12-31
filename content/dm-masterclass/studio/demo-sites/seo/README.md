# Practice websites and search engine of lesson 3.1

`server.cjs` serves the fictional websites learninghub, parksidedoors, megapromedia, northlight, mariaskitchen and harbourrepairs (all `.example`) on this computer:

    node ../server.cjs &
    HTTPS_PORT=443 node server.cjs

Point these names to `127.0.0.1` in `/etc/hosts`, and let Java trust the certificate that `../certs.sh` makes.

## YaCy

The recordings use the free search engine [YaCy](https://yacy.net) 1.942. Its files are in the official Docker image `yacy/yacy_search_server` (`/opt/yacy_search_server`); it needs Java. Start it with `sh startYACY.sh -f`, without proxy variables, and open `http://localhost:8090/`. Set the use case "Intranet Indexing" (`network.unit.definition = defaults/yacy.network.intranet.unit`), so that it works on this computer only, and call the peer `practice-search`.

1. Begin with an empty index: stop YaCy and delete `DATA/INDEX`, `DATA/HTCACHE` and `DATA/WORK`. Crawling a website a second time can leave only its start page.
2. Crawl mariaskitchen, harbourrepairs, parksidedoors and northlight, one after the other, and keep a copy of `DATA`.
3. Record `r_crawl` (it crawls learninghub live), then `r_index`, then `r_rank`. To repeat them, put the copy back first.

`/thank-you/` has a `noindex` tag and `/internal/` is closed in `robots.txt`; the Index Browser of YaCy shows both. YaCy has ranking rules of its own, so its order says nothing about Google.
