export interface FeatureItemObject {
  text?: string
  bold?: boolean
  included?: boolean
}

export type FeatureItem = string | FeatureItemObject

export function formatFeature(feat: FeatureItem): { text: string; bold: boolean; included: boolean } {
  if (typeof feat === 'string') {
    return { text: feat, bold: false, included: true }
  }
  return {
    text: String(feat?.text ?? ''),
    bold: Boolean(feat?.bold),
    included: feat?.included !== false
  }
}
