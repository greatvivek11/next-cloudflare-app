# Github Actions

## Structure
- Trigger - on `push, pull_request` etc.
- Workflow scoped Env vars.
- Jobs - sequential order (default)
- Steps - Commands inside jobs.

## Good to know
- Dependent jobs - `needs` (runs only if dependent job succeeds)
- Step outputs
- Job outputs
- Workflow outputs

### Pitfalls
1. Reusable worksflows don't fetch secrets directly. They have to be passed explicitly in `workflow_call`.
2. `workflow_call` is **mandatory** in `workflow_run`.
3. can't use `runs-on` on the resuable workflow caller.

### Useful Bash commands
1. `if [ $(whoami) = 'root' ]; then echo "root"; else echo "not root"; fi`

### Code snippets
- on how to receive inputs and secrets in reusable workflows. somehow secrets don't work! 
```
workflow_call:
    inputs:
      ENV:
        required: true
        type: string
    secrets:
      TOKEN:
        required: true
```