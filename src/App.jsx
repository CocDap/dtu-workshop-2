import { useEffect, useState } from "react";

import {
  useAccount,
  useWriteContract,
  useWaitForTransactionReceipt
} from "wagmi";

import toast from "react-hot-toast";

import Navbar from "./components/Navbar";
import CreateWorkshop from "./components/CreateWorkshop";
import WorkshopCard from "./components/WorkshopCard";

import {
  CONTRACT_ADDRESS,
  workshopAbi
} from "./abi/workshopAbi";

import {
  useWorkshopCount,
  useWorkshop,
  useCheckStatus
} from "./hooks/useWorkshop";

export default function App() {

  const { address } = useAccount();

  const [ids, setIds] = useState([]);

  const {
    data: workshopCount,
    refetch
  } = useWorkshopCount();

  useEffect(() => {

    if (!workshopCount) return;

    const arr = [];

    for (
      let i = 1;
      i <= Number(workshopCount);
      i++
    ) {
      arr.push(i);
    }

    setIds(arr);

  }, [workshopCount]);

  const {
    writeContractAsync
  } = useWriteContract();

  const createWorkshop = async (name) => {

    try {

      const hash =
        await writeContractAsync({
          abi: workshopAbi,
          address: CONTRACT_ADDRESS,
          functionName:
            "createWorkshop",
          args: [name]
        });

      toast.loading(
        "Creating workshop...",
        {
          id: hash
        }
      );

      return hash;

    } catch (err) {

      toast.error(err.shortMessage);

    }
  };

  const checkIn = async (id) => {

    try {

      const hash =
        await writeContractAsync({
          abi: workshopAbi,
          address: CONTRACT_ADDRESS,
          functionName: "checkIn",
          args: [id]
        });

      toast.loading(
        "Checking in...",
        {
          id: hash
        }
      );

      return hash;

    } catch (err) {

      toast.error(err.shortMessage);

    }
  };

  return (
    <div>

      <Navbar />

      <div className="container">

        <CreateWorkshop
          onCreate={createWorkshop}
        />

        <div className="grid">

          {
            ids.map((id) => (
              <WorkshopItem
                key={id}
                id={id}
                address={address}
                onCheckIn={checkIn}
                reload={refetch}
              />
            ))
          }

        </div>

      </div>

    </div>
  );
}

function WorkshopItem({
  id,
  address,
  onCheckIn,
  reload
}) {

  const {
    data: workshop,
    refetch
  } = useWorkshop(id);

  const {
    data: checkedIn,
    refetch: reloadCheck
  } = useCheckStatus(
    id,
    address
  );

  useEffect(() => {

    refetch();
    reloadCheck();

  }, []);

  if (!workshop) return null;

  return (
    <WorkshopCard
      workshop={{
        id:
          Number(workshop[0]),
        name:
          workshop[1],
        creator:
          workshop[2],
        checkInCount:
          Number(workshop[3])
      }}
      checkedIn={checkedIn}
      onCheckIn={async () => {

        await onCheckIn(id);

        await refetch();

        await reload();

        await reloadCheck();

        toast.success(
          "Updated successfully"
        );
      }}
    />
  );
}