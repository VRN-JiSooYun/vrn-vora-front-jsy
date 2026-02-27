export interface ICommanderOption {
  icon?: string
  title: string
  description?: string
  disabled?: boolean
  onSelect?(): void
}

export interface ICommander {
  description: string // displayed as placeholder
  defaultValue: string
  normalizeInput?(input: string): string
  onInput(input: string): ICommanderOption[]
  onSelect(option: ICommanderOption): void
}
