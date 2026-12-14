// check-class-name.test.js の例。検出される行に「expect: 規則の名前」を書く
import {
  Button as AriaButton,
  type ButtonProps,
  composeRenderProps,
  Link as AriaLink,
  type LinkProps,
} from 'react-aria-components'
import clsx from 'clsx'

export const ClsxInJsx = ({ className, ...props }: ButtonProps) => (
  <AriaButton className={clsx('wip-a', className /* expect: clsx-function */)} {...props} />
)

export const ClsxInVariable = ({ className, ...props }: ButtonProps) => {
  const classNames = clsx('wip-b', '-size-m', className) // expect: clsx-function
  return <AriaButton className={classNames} {...props} />
}

export const ClsxWithCondition = ({ className, isDisabled, ...props }: ButtonProps) => {
  const classNames = clsx('wip-c', !isDisabled && className) // expect: clsx-function
  return <AriaButton className={classNames} isDisabled={isDisabled} {...props} />
}

export const ClsxWithArray = ({ className, ...props }: ButtonProps) => {
  const classNames = clsx(['wip-d', className]) // expect: clsx-function
  return <AriaButton className={classNames} {...props} />
}

export const ClsxWithProperty = (props: LinkProps) => {
  const classNames = clsx('wip-e', props.className) // expect: clsx-function
  return <AriaLink {...props} className={classNames} />
}

export const ComposeRenderPropsInJsx = ({ className, ...props }: ButtonProps) => (
  <AriaButton
    className={composeRenderProps(className /* expect: compose-render-props */, (value) =>
      clsx('wip-f', value)
    )}
    {...props}
  />
)

export const ComposeRenderPropsWithProperty = (props: LinkProps) => {
  const classNames = composeRenderProps(props.className, (value) => clsx('wip-g', value)) // expect: compose-render-props
  return <AriaLink {...props} className={classNames} />
}
