# Security

This policy covers every Victor Studios open-source repository. Some packages, such as `safe-redirect-check` and `safe-ui-blocks`, exist to make code safer, so we take reports about them seriously.

## Reporting a vulnerability

Please do not report security problems in public issues, discussions or pull requests.

Report them privately through GitHub's **private vulnerability reporting**:

1. Open the repository concerned on GitHub.
2. Go to the **Security** tab.
3. Choose **Report a vulnerability** and fill in the form.

The report is visible only to you and the repository's maintainers. GitHub's own guide is [Privately reporting a security vulnerability](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability).

If a repository does not show the **Report a vulnerability** button, open a short issue that asks for a private contact, and do not include any details of the problem in it.

## What to include

- what the problem is and what an attacker could do with it,
- a minimal reproduction (input, code, or a failing test),
- the version or commit you tested.

## What happens next

We aim to acknowledge a report within 3 working days, and to tell you within 10 working days whether we accept it and how we plan to fix it. When a fix is ready we publish it together with a GitHub security advisory, and we credit you unless you ask us not to.

## Supported versions

Only the latest released version of each package receives security fixes. Packages that have not been released yet are fixed on their `main` branch.
