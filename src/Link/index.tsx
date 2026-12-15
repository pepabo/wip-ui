'use client'

import {
  Link as AriaLink,
  type LinkProps as AriaLinkProps,
  VisuallyHidden,
} from 'react-aria-components'

import { Icon } from '../Icon'
import { composeClassName } from '../utils/composeClassName'

import type { FC } from 'react'
import './_index.scss'

type LinkColor = 'neutral' | 'white'

interface Props extends AriaLinkProps {
  /** リンクの色。white は暗い背景の上に置くときに使う */
  color?: LinkColor
}

export const Link: FC<Props> = ({ children, color = 'neutral', className, ...props }) => {
  const classNames = composeClassName('wip-link', `-color-${color}`, className)
  const opensInNewTab = props.target === '_blank'

  return (
    <AriaLink className={classNames} {...props}>
      {(renderProps) => {
        const content = typeof children === 'function' ? children(renderProps) : children
        if (!opensInNewTab) return content
        return (
          <>
            {content}
            <Icon name="launch" className="_new-tab-icon" aria-hidden="true" />
            <VisuallyHidden elementType="span">（新しいタブで開く）</VisuallyHidden>
          </>
        )
      }}
    </AriaLink>
  )
}

export type { LinkColor, Props as LinkProps }
