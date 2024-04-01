import TextInput from "@/components/atoms/textinput/TextInput";

export function FilterComponent({ filterText, onFilter, onClear }: any) {
  return (
    <>
      <TextInput
        onIconRightClick={onClear}
        iconRight='Close'
        fullWidth
        iconLeft='SearchIcon'
        type='text'
        variant='standard'
        placeholder='Search by Number, Status, or Customer'
        value={filterText}
        setValue={onFilter}
        isValid={true} />
    </>
  );
}
