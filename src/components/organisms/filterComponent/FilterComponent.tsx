import TextInput from "@/components/atoms/textinput/TextInput";

export function FilterComponent({ filterText, onFilter, onClear, placeholder }: any) {
  return (
    <>
      <TextInput
        onIconRightClick={onClear}
        iconRight='Close'
        fullWidth
        iconLeft='SearchIcon'
        type='text'
        variant='standard'
        placeholder={placeholder ?? 'Search by Number, Status, or Customer'}
        value={filterText}
        setValue={onFilter}
        isValid={true} />
    </>
  );
}
