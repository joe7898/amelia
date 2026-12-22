import { Component, ReactNode } from "react";
import { reloadGlobleOnce } from "../util/boot";

type Props = { children: ReactNode };

export default class BootErrorBoundary extends Component<Props> {
  componentDidCatch() {
    reloadGlobleOnce();
  }

  render() {
    return this.props.children;
  }
}
