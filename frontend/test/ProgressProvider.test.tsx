
import { describe, it, expect, jest, beforeEach, afterEach } from "@jest/globals";
import { render, act, cleanup } from "@testing-library/react";
import ProgressProviderUsingClass from "../src/ProgressProvider";




describe("ProgressProviderUsingClass", () => {
  let animationFrames: FrameRequestCallback[];

  let requestAnimationFrameSpy: jest.SpiedFunction<
    typeof requestAnimationFrame
  >;

  let cancelAnimationFrameSpy: jest.SpiedFunction<
    typeof cancelAnimationFrame
  >;

  beforeEach(() => {
    animationFrames = [];

    requestAnimationFrameSpy = jest
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation((callback) => {
        animationFrames.push(callback);
        return animationFrames.length;
      });

    cancelAnimationFrameSpy = jest
      .spyOn(window, "cancelAnimationFrame")
      .mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    jest.restoreAllMocks();
  });

  it("should initialize with valueStart", () => {
    const { getByText } = render(
      <ProgressProviderUsingClass valueStart={20} valueEnd={100}>
        {(value) => <div>{value}</div>}
      </ProgressProviderUsingClass>
    );

    expect(getByText("20")).toBeTruthy();
  });

  it("should initialize with 0 when valueStart is undefined", () => {
    const { getByText } = render(
      <ProgressProviderUsingClass valueEnd={100}>
        {(value) => <div>{value}</div>}
      </ProgressProviderUsingClass>
    );

    expect(getByText("0")).toBeTruthy();
  });

  it("should update value after two animation frames", () => {
    const { getByText } = render(
      <ProgressProviderUsingClass valueStart={0} valueEnd={100}>
        {(value) => <div>{value}</div>}
      </ProgressProviderUsingClass>
    );

    expect(getByText("0")).toBeTruthy();

    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(1);

    act(() => {
      animationFrames[0](0);
    });

    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(2);

    act(() => {
      animationFrames[1](0);
    });

    expect(getByText("100")).toBeTruthy();
  });

  it("should cancel first animation frame when unmounted", () => {
    const { unmount } = render(
      <ProgressProviderUsingClass valueStart={0} valueEnd={100}>
        {(value) => <div>{value}</div>}
      </ProgressProviderUsingClass>
    );

    unmount();

    expect(cancelAnimationFrameSpy).toHaveBeenCalledTimes(1);
    expect(cancelAnimationFrameSpy).toHaveBeenCalledWith(1);
  });

  it("should cancel both animation frames when unmounted", () => {
    const { unmount } = render(
      <ProgressProviderUsingClass valueStart={0} valueEnd={100}>
        {(value) => <div>{value}</div>}
      </ProgressProviderUsingClass>
    );

    act(() => {
      animationFrames[0](0);
    });

    unmount();

    expect(cancelAnimationFrameSpy).toHaveBeenCalledTimes(2);
    expect(cancelAnimationFrameSpy).toHaveBeenNthCalledWith(1, 1);
    expect(cancelAnimationFrameSpy).toHaveBeenNthCalledWith(2, 2);
  });
});
