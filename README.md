# FresherFirst job board

A dependency-free static website for GitHub Pages. The intended custom domain is **jobs.lohiyaanirudh.tech** (not configured yet).

## Publish safely
1. Create a new public repository named `fresherfirst-jobs` in the intended GitHub account. Do not reuse the main website repository.
2. Put these files in the root of its main branch. Enable Pages from main/root.
3. Verify the generated github.io URL. In Pages settings set the custom domain to jobs.lohiyaanirudh.tech. At the DNS provider create a CNAME solely for `jobs`, targeting the account's GitHub Pages hostname, not the repository path. Confirm the DNS check and enable HTTPS; do not modify the apex or existing records.
4. Verify the custom HTTPS URL loads and official application buttons work before enabling Instagram replies.

## Feed
`jobs.json` contains only public job information. The single initial record is sourced from Amazon's official listing and checked December 23, 2026. n8n should update this JSON using a repo-scoped credential (no tokens in source). Upsert by stable employer and job ID, use verifiedAt in UTC YYYY-MM-DD, and mark closed jobs as closed. Do not add unverified URLs. Unknown closing date is null. The browser hides expired, closed and not-rechecked-in-five-days entries by default. The workflow should refresh active listings daily, not count unverified or stale jobs.

## Publishing/DM safety
Publish the web listing and verify its availability before posting the Reel. A comment-triggered private reply should be one message responding to the LINK keyword on FresherFirst's own media, containing the permanent public address, not a different URL per listing. Dedupe event IDs and commenter replies; no unsolicited outreach. Respect Meta API permissions and reply windows and pause on auth/rate-limit/restriction errors. Keep workflows inactive until the account authorization and end-to-end test are verified.
