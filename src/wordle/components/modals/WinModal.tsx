import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { CheckIcon } from "@heroicons/react/outline";
import { MiniGrid } from "../mini-grid/MiniGrid";
import { solution } from "../../lib/words";

type Props = {
  isOpen: boolean;
  handleClose: () => void;
  guesses: string[];
  won: boolean;
  onContinue: () => void;
};

export const WinModal = ({
  isOpen,
  handleClose,
  guesses,
  won,
  onContinue,
}: Props) => {
  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="fixed z-50 inset-0 overflow-y-auto"
        onClose={handleClose}
      >
        <div className="flex min-h-full items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Dialog.Overlay className="fixed inset-0 bg-black bg-opacity-70 transition-opacity" />
          </Transition.Child>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <div className="relative w-full max-w-[260px] rounded-lg border border-[#3a3a3c] bg-[#121213] px-5 py-5 text-center shadow-xl">
              {won && (
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#538d4e]">
                  <CheckIcon className="h-5 w-5 text-white" aria-hidden="true" />
                </div>
              )}
              <Dialog.Title
                as="h3"
                className="mt-3 text-lg font-medium leading-6 text-[#d7dadc]"
              >
                {won ? "You won!" : `The word was ${solution}`}
              </Dialog.Title>
              <div className="mt-3 flex justify-center">
                <MiniGrid guesses={guesses} />
              </div>
              <p className="mt-3 text-sm text-[#818384]">There's one more.</p>
              <button
                type="button"
                className="mt-4 inline-flex w-full justify-center rounded-md bg-[#538d4e] px-4 py-2 text-base font-medium text-white hover:bg-[#6aaa64] focus:outline-none sm:text-sm"
                onClick={onContinue}
              >
                Continue
              </button>
            </div>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  );
};
