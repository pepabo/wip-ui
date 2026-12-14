'use client'

import { useEffect, useState } from 'react'
import { Tab as AriaTab, type TabProps } from 'react-aria-components'

import { composeClassName } from '../utils/composeClassName'

interface Props extends TabProps {
  ref?: React.Ref<HTMLDivElement>
}

const useTabState = () => {
  const [state, setState] = useState({
    isActivated: false,
  })
  const [element, setElement] = useState<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!element) return

    const checkAttributes = () => {
      const isSelected = element.getAttribute('data-selected') === 'true'
      setState({
        isActivated: isSelected,
      })
    }

    checkAttributes()

    const observer = new MutationObserver(() => {
      checkAttributes()
    })

    observer.observe(element, {
      attributes: true,
      attributeFilter: ['data-selected'],
    })

    return () => observer.disconnect()
  }, [element])

  return { state, setElement }
}

export const Tab = ({ children, ref, ...props }: Props) => {
  const { state, setElement } = useTabState()
  const { isActivated } = state

  const tabClasses = composeClassName('_item', {
    '--activated': isActivated,
  })

  return (
    <AriaTab
      className={tabClasses}
      ref={(el: HTMLDivElement | null) => {
        setElement(el)
        if (typeof ref === 'function') {
          ref(el)
        }
      }}
      {...props}
    >
      {(renderProps) => (
        <span className="_body">
          {typeof children === 'function' ? children(renderProps) : children}
        </span>
      )}
    </AriaTab>
  )
}

export type { Props as TabProps }
