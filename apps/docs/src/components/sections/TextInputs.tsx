import * as React from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Icon,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
  NumberField,
  PasswordField,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  Textarea,
  TextField,
  TextFieldGroup,
} from "@tailmater/react";
import { Demo, Section } from "../Showcase";

/** Standard side sheet that becomes modal in compact windows. */
const maxMessageLength = 120;

function InputGroupDemo() {
  const [message, setMessage] = React.useState("");
  const [isPasswordShown, setIsPasswordShown] = React.useState(false);

  return (
    <>
      <Field>
        <FieldLabel htmlFor="group-website">Website</FieldLabel>
        <InputGroup dir="ltr">
          <InputGroupAddon>
            <InputGroupText id="group-website-prefix">https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput
            id="group-website"
            aria-describedby="group-website-prefix"
            placeholder="example.com"
          />
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="group-price">Price</FieldLabel>
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>$</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput
            id="group-price"
            inputMode="decimal"
            defaultValue="0"
            aria-invalid
            aria-describedby="group-price-currency group-price-error"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupText id="group-price-currency">USD</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        <FieldError id="group-price-error">Enter a price above zero</FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="group-password">Password</FieldLabel>
        <InputGroup>
          <InputGroupAddon>
            <Icon>lock</Icon>
          </InputGroupAddon>
          <InputGroupInput
            id="group-password"
            type={isPasswordShown ? "text" : "password"}
            autoComplete="off"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="icon"
              aria-label="Show password"
              aria-pressed={isPasswordShown}
              onClick={() => setIsPasswordShown(!isPasswordShown)}
            >
              <Icon>{isPasswordShown ? "visibility_off" : "visibility"}</Icon>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="group-message">Message</FieldLabel>
        <InputGroup>
          <InputGroupTextarea
            id="group-message"
            aria-describedby="group-message-count"
            placeholder="Say hello"
            maxLength={maxMessageLength}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
          <InputGroupAddon align="block-end">
            <InputGroupText id="group-message-count" className="text-xs">
              {maxMessageLength - message.length} characters left
            </InputGroupText>
            <InputGroupButton
              variant="default"
              className="ms-auto"
              disabled={!message}
              onClick={() => setMessage("")}
            >
              Send
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="group-disabled">Disabled</FieldLabel>
        <InputGroup>
          <InputGroupInput id="group-disabled" defaultValue="tailmater" disabled />
          <InputGroupAddon align="inline-end">
            <InputGroupText>.com</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </>
  );
}

const cities = [
  "Baguio",
  "Cebu City",
  "Davao City",
  "Iloilo City",
  "Makati",
  "Manila",
  "Quezon City",
];

const themes = { system: "Follow the system", light: "Light", dark: "Dark" };

function SelectDemo() {
  return (
    <>
      {(["filled", "outlined"] as const).map((variant) => (
        <Select key={variant} items={themes}>
          <SelectTrigger
            variant={variant}
            label="Theme"
            description="You can change it later"
            leading={<Icon>palette</Icon>}
          >
            <SelectValue placeholder="Choose one" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(themes).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ))}
      <Select>
        <SelectTrigger label="Time zone" error="Choose a time zone">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Asia</SelectLabel>
            <SelectItem value="Manila">Manila</SelectItem>
            <SelectItem value="Tokyo">Tokyo</SelectItem>
            <SelectItem value="Jakarta">Jakarta</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Europe</SelectLabel>
            <SelectItem value="Berlin">Berlin</SelectItem>
            <SelectItem value="Lisbon">Lisbon</SelectItem>
            <SelectItem value="Oslo" disabled>
              Oslo
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Select defaultValue="Name">
        <SelectTrigger size="sm" variant="outlined" label="Sort by">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {["Name", "Date", "Size"].map((value) => (
            <SelectItem key={value} value={value}>
              {value}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  );
}

function OtpDemo() {
  const [code, setCode] = React.useState("");
  const isWrong = code.length === 6 && code !== "123456";

  return (
    <Field data-invalid={isWrong}>
      <FieldLabel htmlFor="otp">Verification code</FieldLabel>
      <InputOTP
        id="otp"
        maxLength={6}
        pattern="^\d+$"
        value={code}
        onChange={setCode}
        aria-invalid={isWrong}
        aria-describedby="otp-help"
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription id="otp-help" role="status">
        {isWrong ? "Wrong code. Try 123456." : "Try 123456, or anything else for an error."}
      </FieldDescription>
    </Field>
  );
}

export function TextInputsSection() {
  return (
    <Section id="text-inputs" title="Text inputs">
      {(["filled", "outlined"] as const).map((variant) => (
        <Demo
          key={variant}
          title={variant === "filled" ? "Filled" : "Outlined"}
          className="flex w-[360px] max-w-full flex-col gap-6 pt-2"
        >
          <TextField variant={variant} label="Name" description="As shown on your passport" />
          <TextField
            variant={variant}
            label="Search"
            placeholder="City or airport"
            leading={<Icon>search</Icon>}
          />
          <TextField
            variant={variant}
            label="Email"
            type="email"
            defaultValue="ada@"
            error="Enter a complete email address"
          />
          <PasswordField
            variant={variant}
            label="Password"
            autoComplete="new-password"
            description="At least 8 characters"
          />
          <NumberField
            variant={variant}
            label="Guests"
            defaultValue={2}
            min={1}
            max={8}
            description="Up to 8"
          />
          <NumberField
            variant={variant}
            label="Budget"
            min={0}
            step={50}
            locale="en-US"
            format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
          />
          <TextField variant={variant} label="Comments" multiline />
          <TextField variant={variant} label="Disabled" disabled defaultValue="Read only" />
          <Combobox items={cities}>
            <ComboboxInput
              variant={variant}
              label="City"
              description="Type to filter the list"
              showClear
            />
            <ComboboxContent>
              <ComboboxEmpty>No cities found</ComboboxEmpty>
              <ComboboxList>
                {(city: string) => (
                  <ComboboxItem key={city} value={city}>
                    {city}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Demo>
      ))}
      <Demo title="Select" className="flex w-[360px] max-w-full flex-col gap-6 pt-2">
        <SelectDemo />
      </Demo>
      <Demo title="Native select" className="flex w-[360px] max-w-full flex-col gap-6 pt-2">
        <Field>
          <FieldLabel htmlFor="native-country">Country</FieldLabel>
          <NativeSelect id="native-country" className="w-full" defaultValue="ph">
            <NativeSelectOptGroup label="Asia">
              <NativeSelectOption value="jp">Japan</NativeSelectOption>
              <NativeSelectOption value="ph">Philippines</NativeSelectOption>
            </NativeSelectOptGroup>
            <NativeSelectOptGroup label="Europe">
              <NativeSelectOption value="hu">Hungary</NativeSelectOption>
              <NativeSelectOption value="pt">Portugal</NativeSelectOption>
            </NativeSelectOptGroup>
          </NativeSelect>
        </Field>
        <div className="flex gap-4">
          <NativeSelect size="sm" aria-label="Sort by">
            <NativeSelectOption>Newest</NativeSelectOption>
            <NativeSelectOption>Oldest</NativeSelectOption>
          </NativeSelect>
          <NativeSelect size="sm" aria-label="Disabled" disabled>
            <NativeSelectOption>Disabled</NativeSelectOption>
          </NativeSelect>
        </div>
      </Demo>
      <Demo title="Input OTP" className="flex w-[360px] max-w-full flex-col gap-6 pt-2">
        <OtpDemo />
        <Field>
          <FieldLabel htmlFor="otp-disabled">Disabled</FieldLabel>
          <InputOTP id="otp-disabled" maxLength={4} defaultValue="12" disabled>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
        </Field>
      </Demo>
      <Demo title="Connected fields" className="w-[360px] max-w-full pt-2">
        <TextFieldGroup aria-label="Address">
          <TextField label="Street" autoComplete="address-line1" />
          <TextField label="City" autoComplete="address-level2" />
          <TextField label="Postal code" autoComplete="postal-code" />
        </TextFieldGroup>
      </Demo>
      <Demo title="Input group" className="flex w-[360px] max-w-full flex-col gap-6 pt-2">
        <InputGroupDemo />
      </Demo>
      <Demo title="Field" className="flex w-[360px] max-w-full flex-col gap-6 pt-2">
        <Field>
          <FieldLabel htmlFor="field-city">City</FieldLabel>
          <Input id="field-city" placeholder="Manila" aria-describedby="field-city-help" />
          <FieldDescription id="field-city-help">Where should we deliver?</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="field-notes">Notes</FieldLabel>
          <Textarea id="field-notes" placeholder="Anything the courier should know" />
        </Field>
      </Demo>
    </Section>
  );
}
