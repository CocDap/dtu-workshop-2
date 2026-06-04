import {
    useAccount,
    useConnect,
    useDisconnect
  } from "wagmi";
  
  import toast from "react-hot-toast";
  
  export default function Navbar() {
  
    const { address, isConnected } = useAccount();
  
    const { connect, connectors } = useConnect();
  
    const { disconnect } = useDisconnect();
  
    const copyAddress = async () => {
      await navigator.clipboard.writeText(address);
  
      toast.success("Address copied");
    };
  
    return (
      <nav className="navbar">
  
        <div className="logo">
          DTU Workshop
        </div>
  
        {
          isConnected ? (
            <div className="wallet-box">
  
              <button onClick={copyAddress}>
                {address.slice(0, 6)}...
                {address.slice(-4)}
              </button>
  
              <button
                onClick={() => disconnect()}
              >
                Disconnect
              </button>
  
            </div>
          ) : (
            <button
              onClick={() =>
                connect({
                  connector: connectors[0]
                })
              }
            >
              Connect Wallet
            </button>
          )
        }
  
      </nav>
    );
  }