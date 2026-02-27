import React from "react";
import { IAlarms } from "./IAlarms";

export interface IAlarmsComponent extends IAlarms {
  setActiveFn(): any;
  setNewDaysFn: React.Dispatch<React.SetStateAction<number[]>>;
}
