import * as React from "react";
import {
  Avatar,
  AvatarFallback,
  Button,
  Calendar,
  Checkbox,
  CheckboxGroup,
  ChipGroup,
  DatePicker,
  DatePickerDialogContent,
  DateRangePickerDialogContent,
  Dialog,
  DialogTrigger,
  DirectionProvider,
  FilterChip,
  Icon,
  IconButton,
  InputChip,
  RadioGroup,
  RadioGroupItem,
  ScrollField,
  Slider,
  SliderLabel,
  SliderValue,
  Switch,
  TimePicker,
  TimePickerDialogContent,
} from "@tailmater/react";
import { Demo, Section } from "../Showcase";
import { QuestionnaireDemo } from "../QuestionnaireDemo";
import { ControlLabel } from "./shared";

const shutterSpeeds = ["1/30", "1/60", "1/125", "1/250", "1/500"];

function TimeDialog({
  label,
  ...props
}: { label: string } & Omit<React.ComponentProps<typeof TimePickerDialogContent>, "title">) {
  const [time, setTime] = React.useState("07:00");

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        {label}, {time}
      </DialogTrigger>
      <TimePickerDialogContent
        title="Select a time"
        value={time}
        onValueChange={setTime}
        {...props}
      />
    </Dialog>
  );
}

function DateDialog({
  label,
  ...props
}: { label: string } & React.ComponentProps<typeof DatePickerDialogContent>) {
  const [date, setDate] = React.useState("2025-08-17");

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        {label}, {date || "no date"}
      </DialogTrigger>
      <DatePickerDialogContent value={date} onValueChange={setDate} {...props} />
    </Dialog>
  );
}

function RangeDialog({
  label,
  ...props
}: { label: string } & React.ComponentProps<typeof DateRangePickerDialogContent>) {
  const [range, setRange] = React.useState({ start: "2025-08-17", end: "2025-08-23" });

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        {label}, {range.start} to {range.end}
      </DialogTrigger>
      <DateRangePickerDialogContent
        title="Depart - Return dates"
        value={range}
        onValueChange={setRange}
        {...props}
      />
    </Dialog>
  );
}

function WeightField() {
  const [mode, setMode] = React.useState<"scroll" | "input">("scroll");
  const isInput = mode === "input";

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span id="weight-label" className="font-medium">
          Weight in kg
        </span>
        <IconButton
          variant="ghost"
          aria-label={isInput ? "Scroll to the weight" : "Type the weight"}
          onClick={() => setMode(isInput ? "scroll" : "input")}
        >
          <Icon>{isInput ? "swipe_vertical" : "keyboard"}</Icon>
        </IconButton>
      </div>
      <ScrollField
        aria-labelledby="weight-label"
        min={30}
        max={150}
        defaultValue={72}
        mode={mode}
        className="w-full"
      />
    </div>
  );
}

export function SelectionSection() {
  const [people, setPeople] = React.useState(["Ada", "Grace"]);
  const [hasPlace, setHasPlace] = React.useState(true);

  return (
    <Section id="selection" title="Selection" className="gap-12">
      <Demo title="Checkbox">
        <ControlLabel>
          <Checkbox defaultChecked />
          Checked
        </ControlLabel>
        <ControlLabel>
          <Checkbox />
          Unchecked
        </ControlLabel>
        <ControlLabel>
          <Checkbox indeterminate />
          Indeterminate
        </ControlLabel>
        <ControlLabel>
          <Checkbox disabled defaultChecked />
          Disabled
        </ControlLabel>
      </Demo>

      <Demo title="Checkbox group">
        <CheckboxGroup
          aria-label="Notifications"
          className="gap-0"
          allValues={["Comments", "Likes", "New followers"]}
          defaultValue={["Comments"]}
        >
          <ControlLabel>
            <Checkbox parent />
            Notifications
          </ControlLabel>
          <div className="flex flex-col ps-8">
            {["Comments", "Likes", "New followers"].map((kind) => (
              <ControlLabel key={kind}>
                <Checkbox value={kind} />
                {kind}
              </ControlLabel>
            ))}
          </div>
        </CheckboxGroup>
      </Demo>

      <Demo title="Radio">
        <RadioGroup defaultValue="standard" aria-label="Delivery" className="gap-0">
          <ControlLabel>
            <RadioGroupItem value="standard" />
            Standard
          </ControlLabel>
          <ControlLabel>
            <RadioGroupItem value="express" />
            Express
          </ControlLabel>
          <ControlLabel>
            <RadioGroupItem value="drone" disabled />
            Disabled
          </ControlLabel>
        </RadioGroup>
      </Demo>

      <Demo title="Switch">
        <ControlLabel>
          <Switch defaultChecked />
          Wi-Fi
        </ControlLabel>
        <ControlLabel>
          <Switch showIcons={false} />
          Bluetooth
        </ControlLabel>
        <ControlLabel>
          <Switch disabled defaultChecked />
          Disabled
        </ControlLabel>
      </Demo>

      <Demo title="Chips" className="flex max-w-sm flex-col gap-4">
        <ChipGroup aria-label="Diet">
          <FilterChip defaultPressed>Vegetarian</FilterChip>
          <FilterChip>Vegan</FilterChip>
          <FilterChip icon={<Icon>local_fire_department</Icon>}>Spicy</FilterChip>
          <FilterChip disabled>Sold out</FilterChip>
        </ChipGroup>
        <ChipGroup aria-label="Trip">
          {hasPlace && (
            <InputChip
              icon={<Icon>location_on</Icon>}
              defaultPressed
              removeLabel="Remove Manila"
              onRemove={() => setHasPlace(false)}
            >
              Manila
            </InputChip>
          )}
          {people.map((person) => (
            <InputChip
              key={person}
              avatar={
                <Avatar>
                  <AvatarFallback>{person[0]}</AvatarFallback>
                </Avatar>
              }
              removeLabel={`Remove ${person}`}
              onRemove={() => setPeople(people.filter((other) => other !== person))}
            >
              {person}
            </InputChip>
          ))}
        </ChipGroup>
      </Demo>

      <Demo
        title="Assist and suggestion chips, now buttons"
        className="flex flex-wrap items-center gap-2"
      >
        <Button size="sm" shape="square" variant="outline">
          <Icon>event</Icon>
          Add to calendar
        </Button>
        <Button size="sm" shape="square" variant="elevated">
          Sounds good
        </Button>
      </Demo>

      <Demo title="Sliders" className="flex w-72 max-w-full flex-col gap-4">
        <Slider defaultValue={40}>
          <SliderLabel>Volume</SliderLabel>
          <SliderValue />
        </Slider>
        <Slider defaultValue={[20, 70]} aria-label={["Minimum price", "Maximum price"]} />
        <Slider defaultValue={30} disabled aria-label="Disabled" />
        <Slider defaultValue={60} orientation="vertical" aria-label="Brightness" className="h-40" />
      </Demo>

      <Demo title="Right-to-left" className="w-72 max-w-full">
        <DirectionProvider direction="rtl">
          <div dir="rtl" lang="ar">
            <Slider defaultValue={40}>
              <SliderLabel>مستوى الصوت</SliderLabel>
              <SliderValue />
            </Slider>
          </div>
        </DirectionProvider>
      </Demo>
      <Demo title="Slider sizes and inset icon" className="flex w-72 max-w-full flex-col gap-4">
        <Slider defaultValue={50} size="xs" aria-label="Extra small" />
        <Slider defaultValue={50} size="sm" aria-label="Small" />
        <Slider defaultValue={50} size="md" icon={<Icon>volume_up</Icon>} aria-label="Volume" />
        <Slider defaultValue={0} size="md" icon={<Icon>volume_off</Icon>} aria-label="Muted" />
        <Slider defaultValue={50} size="lg" icon={<Icon>brightness_6</Icon>} aria-label="Light" />
        <Slider defaultValue={50} size="xl" icon={<Icon>thermostat</Icon>} aria-label="Heating" />
        <Slider
          defaultValue={60}
          size="md"
          orientation="vertical"
          icon={<Icon>volume_up</Icon>}
          aria-label="Vertical volume"
          className="h-40"
        />
      </Demo>

      <Demo title="Stop and value indicators" className="flex w-72 max-w-full flex-col gap-4 pt-10">
        <Slider stops valueIndicator step={20} defaultValue={40} aria-label="Font size" />
        <Slider
          stops
          valueIndicator
          step={5}
          min={10}
          max={35}
          defaultValue={[15, 25]}
          format={{ style: "unit", unit: "celsius" }}
          aria-label={["Lowest temperature", "Highest temperature"]}
        />
        <Slider
          stops
          valueIndicator
          centered
          min={-3}
          max={3}
          defaultValue={1}
          size="md"
          aria-label="Exposure in stops"
        />
        <Slider stops disabled step={25} defaultValue={50} aria-label="Disabled with stops" />
        <Slider
          stops
          valueIndicator
          step={25}
          defaultValue={50}
          orientation="vertical"
          aria-label="Fan speed"
          className="ms-16 h-40"
        />
      </Demo>

      <Demo title="Centered sliders" className="flex w-72 max-w-full flex-col gap-4">
        <Slider centered min={-50} max={50} defaultValue={-20} aria-label="Balance" />
        <Slider centered min={-50} max={50} defaultValue={0} aria-label="Tint" />
        <Slider centered min={-50} max={50} defaultValue={30} size="md" aria-label="Contrast" />
        <Slider
          centered
          min={-50}
          max={50}
          defaultValue={-20}
          orientation="vertical"
          aria-label="Exposure"
          className="h-40"
        />
      </Demo>

      <Demo
        title="Scroll fields"
        className="flex w-[360px] max-w-full flex-col gap-7 rounded-3xl bg-surface-container-high p-4"
      >
        <WeightField />
        <div className="flex flex-wrap gap-x-4 gap-y-7">
          <ScrollField
            aria-label="Rounds"
            min={1}
            max={12}
            defaultValue={3}
            loop
            className="flex-1"
          />
          <ScrollField
            aria-label="Shutter speed"
            min={0}
            max={shutterSpeeds.length - 1}
            defaultValue={2}
            format={(index) => shutterSpeeds[index]}
            className="flex-1"
          />
        </div>
        <ScrollField aria-label="Disabled" defaultValue={7} max={9} disabled />
      </Demo>

      <Demo
        title="Time pickers"
        className="flex max-w-full flex-col items-start gap-7 rounded-3xl bg-surface-container-high p-4"
      >
        <TimePicker aria-label="Alarm" defaultValue="07:00" />
        <TimePicker aria-label="Departure" defaultValue="19:07" hourCycle={24} />
        <TimePicker aria-label="Disabled" defaultValue="07:00" disabled />
      </Demo>

      <Demo title="Time picker dialogs" className="flex flex-wrap gap-4">
        <TimeDialog label="Dial" />
        <TimeDialog label="24-hour dial" hourCycle={24} />
        <TimeDialog label="Horizontal dial" orientation="horizontal" />
        <TimeDialog label="Scroll" variant="scroll" />
      </Demo>

      <Demo title="Date pickers" className="flex w-72 max-w-full flex-col gap-4">
        <DatePicker label="Departure" defaultValue="2025-08-17" />
        <DatePicker
          variant="outlined"
          label="Weekday in 2025"
          min="2025-01-01"
          max="2025-12-31"
          isDateDisabled={(date) => [0, 6].includes(new Date(`${date}T00:00`).getDay())}
        />
        <DatePicker
          label="German"
          locale="de-DE"
          labels={{ formatDay: "TT", formatYear: "JJJJ" }}
        />
        <DatePicker label="Disabled" defaultValue="2025-08-17" disabled />
      </Demo>

      <Demo title="Date picker dialogs" className="flex flex-wrap gap-4">
        <DateDialog label="Date" />
        <DateDialog label="Typed" defaultMode="input" clearable />
        <RangeDialog label="Dates" />
        <RangeDialog label="Typed" defaultMode="input" />
      </Demo>

      <Demo title="Calendar" className="flex flex-wrap items-start gap-4">
        <Calendar
          mode="single"
          defaultMonth={new Date(2025, 7, 1)}
          className="rounded-(--corner-large)"
        />
      </Demo>
      <QuestionnaireDemo />
    </Section>
  );
}
