import TextInput from "@/components/atoms/textinput/TextInput";

export interface FilterComponentProps {
  filterText: string
  onFilter: (value: string) => void
  onClear: () => void
  placeholder?: string
}
export function FilterComponent({ filterText, onFilter, onClear, placeholder }: FilterComponentProps) {
  return (
    <>
      <TextInput
        onIconRightClick={onClear}
        iconRight='Close'
        fullWidth
        iconLeft='SearchIcon'
        type='text'
        variant='standard'
        placeholder={placeholder ?? ''}
        value={filterText}
        setValue={onFilter}
        isValid={true} />
    </>
  );
}
