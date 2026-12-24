# Contributing

## Publishing

The GitHub Actions Publish workflow uses Marketplace trusted publishing, not a
personal access token. The Marketplace policy must allow this repository and
`.github/workflows/publish.yml`, with no environment specified.

Push a `vMAJOR.MINOR.PATCH` tag on `main` matching the version in `package.json`
to publish. The workflow can also be run manually with an existing tag. Since it
installs dependencies from that tag, the tag must include a version of `vsce`
that supports trusted publishing.
