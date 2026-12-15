// The module that `views.ts` at the root of the repo gives to the first page.
declare module 'virtual:views' {
  export const views: {
    path: string
    title: string
    about: string
    /** an ISO date. Null: git gave no date. */
    updated: string | null
    /** the subject of the last commit that changed the view */
    change: string | null
  }[]
  export const build: { commit: string; date: string } | null
}
