'use client'

import {
  UNSTABLE_Toast as AriaToast,
  UNSTABLE_ToastContent as AriaToastContent,
  type ToastOptions as AriaToastOptions,
  UNSTABLE_ToastQueue as AriaToastQueue,
  UNSTABLE_ToastRegion as AriaToastRegion,
  type ToastRegionProps as AriaToastRegionProps,
  Button,
  Text,
} from 'react-aria-components'
import { flushSync } from 'react-dom'

import { useFlavor } from '../FlavorProvider'
import { Icon } from '../Icon'
import { composeClassName } from '../utils/composeClassName'
import './_index.scss'

type SnackBarState = 'positive' | 'negative' | 'notice' | 'neutral'

interface SnackBarContent {
  message: string
  state?: SnackBarState
}

type Props = Omit<AriaToastRegionProps<SnackBarContent>, 'children'>

export class SnackBarQueue extends AriaToastQueue<SnackBarContent> {
  constructor() {
    super({
      maxVisibleToasts: 3,
      wrapUpdate(fn) {
        if ('startViewTransition' in document) {
          document.startViewTransition(() => {
            flushSync(fn)
          })
        } else {
          fn()
        }
      },
    })
  }

  add(content: SnackBarContent, options?: AriaToastOptions) {
    return super.add(content, {
      timeout: 6000,
      ...options,
    })
  }
}

const getIcon = (state: SnackBarState = 'positive') => {
  switch (state) {
    case 'neutral':
      return null
    case 'negative':
      return 'info_on_circle'
    case 'notice':
      return 'exclamation_on_triangle'
    default:
      return 'check_on_circle'
  }
}

export const SnackBar = ({ queue, ...props }: Props) => {
  // 表示領域は body の直下に描画されるので、フレーバーを自分の要素に付ける
  const flavor = useFlavor()

  return (
    <AriaToastRegion queue={queue} {...props} className="wip-snackbar-region" data-flavor={flavor}>
      {({ toast }) => {
        const icon = getIcon(toast.content.state)
        return (
          <AriaToast
            style={{ viewTransitionName: toast.key }}
            toast={toast}
            className={composeClassName(
              'wip-snackbar',
              `-state-${toast.content.state ?? 'positive'}`
            )}
          >
            <AriaToastContent className="wip-snackbar-content">
              {icon && <Icon name={icon} className="wip-snackbar-icon" />}
              <Text slot="title">{toast.content.message}</Text>
            </AriaToastContent>
            <Button slot="close" className="wip-snackbar-close-button">
              閉じる
            </Button>
          </AriaToast>
        )
      }}
    </AriaToastRegion>
  )
}

export type { SnackBarContent, Props as SnackBarProps }
