import { describe, expect, it } from 'vitest'
import { buildTitle, getPrerenderRoutes, getStaticRoutes } from './seo'
import { profile } from './data'

describe('seo helpers', () => {
  it('builds page titles', () => {
    expect(buildTitle()).toBe(profile.seo.defaultTitle)
    expect(buildTitle('Contact')).toContain(profile.name)
  })

  it('includes dynamic case study and journal routes for prerender', () => {
    const routes = getPrerenderRoutes()
    expect(getStaticRoutes()).toContain('/impact')
    expect(routes.some((route) => route.startsWith('/case-studies/'))).toBe(true)
    expect(routes.some((route) => route.startsWith('/journal/'))).toBe(true)
  })
})
