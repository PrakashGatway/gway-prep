"use client";

import Select, { type Props } from "react-select";
import styles from "./homepage-inputs.module.css";

type HomepageSelectProps<Option, IsMulti extends boolean = false> = Omit<Props<Option, IsMulti>, "instanceId" | "inputId"> & {
  inputId: string;
  compact?: boolean;
  menuZIndex?: number;
};

export default function HomepageSelect<Option, IsMulti extends boolean = false>({
  inputId,
  compact = false,
  menuZIndex = 10001,
  ...props
}: HomepageSelectProps<Option, IsMulti>) {
  return (
    <Select<Option, IsMulti>
      {...props}
      inputId={inputId}
      instanceId={inputId}
      unstyled
      components={{ IndicatorSeparator: null }}
      menuPlacement="auto"
      menuPosition="fixed"
      menuPortalTarget={typeof document === "undefined" ? undefined : document.body}
      maxMenuHeight={260}
      captureMenuScroll={false}
      menuShouldScrollIntoView={false}
      styles={{
        menuPortal: (base) => ({
          ...base,
          zIndex: menuZIndex,
          ...(compact && { width: "min(18rem, calc(100vw - 2rem))" }),
        }),
      }}
      classNames={{
        control: ({ isFocused }) =>
          compact
            ? styles.countryControl
            : `${styles.input} ${styles.selectControl}${isFocused ? ` ${styles.selectFocused}` : ""}${props["aria-invalid"] ? ` ${styles.selectInvalid}` : ""}`,
        input: () => styles.selectInput,
        dropdownIndicator: () => styles.selectIndicator,
        menu: () => styles.menu,
        menuList: () => styles.menuList,
        option: ({ isFocused, isSelected }) =>
          `${styles.option}${isFocused ? ` ${styles.optionFocused}` : ""}${isSelected ? ` ${styles.optionSelected}` : ""}`,
        multiValue: () => styles.multiValue,
        multiValueLabel: () => styles.multiValueLabel,
        multiValueRemove: () => styles.multiValueRemove,
        noOptionsMessage: () => styles.noOptions,
      }}
    />
  );
}
